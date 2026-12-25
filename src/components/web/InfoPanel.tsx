import type { ReactNode } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link, useLocation } from "react-router-dom";
import { useRegion } from "@/contexts/RegionContext";
import { useRoutePrefix } from "@/hooks/useRoutePrefix";
import { isApiAuthEnabled } from "@/lib/api/config";
import { useApiRegion } from "@/lib/api/region";
import { isLoginRequiredError, loginPathFrom, useIsGuest } from "@/lib/guest";
import { getResearchFeedRepository, type FeedArticle, type SeminarCatalogItem } from "@/lib/researchFeed";
import { formatSeminarDate, seminarDDay, seminarDDayLabel } from "@/lib/researchFeed/format";
import { STAGE_URL } from "@/lib/webLinks";

const MAX_ITEMS = 3;
const PANEL_STALE_MS = 5 * 60 * 1000;
const PANEL_QUERY_OPTIONS = { staleTime: PANEL_STALE_MS, retry: false, refetchOnWindowFocus: false } as const;
const CARD_CLASS = "flex flex-col rounded-[20px] p-[22px]";
const DARK_CARD_CLASS = `${CARD_CLASS} border border-[#22302F] bg-web-card`;
const LINK_CLASS = "text-[13px] font-extrabold text-app-main";

/** 홈에서 고른 지역. 로그인 방식에 따라 지역을 보관하는 곳이 다르다. */
function useSelectedRegionId(): string | null {
  const { selectedRegion } = useRegion();
  const { region } = useApiRegion();
  if (!isApiAuthEnabled) return selectedRegion;
  const id = region.subRegionId ?? region.regionId;
  return id === null ? null : String(id);
}

function usePanelData() {
  const regionId = useSelectedRegionId();
  const routePrefix = useRoutePrefix();
  // 로그인하면 볼 수 있는 내용이 달라지므로 따로 보관한다.
  const isGuest = useIsGuest();
  const pageQuery = { regionId, cursor: null, routePrefix };
  const key = [regionId, routePrefix, isGuest];

  const seminars = useQuery({
    queryKey: ["web-panel", "seminars", ...key],
    queryFn: async () => (await getResearchFeedRepository().seminars(pageQuery)).items.slice(0, MAX_ITEMS),
    ...PANEL_QUERY_OPTIONS,
  });
  const news = useQuery({
    queryKey: ["web-panel", "news", ...key],
    queryFn: async () =>
      (await getResearchFeedRepository().feed({ ...pageQuery, category: "ADMISSIONS_NEWS" })).items
        .filter((article) => article.aiRecommended)
        .slice(0, MAX_ITEMS),
    ...PANEL_QUERY_OPTIONS,
  });
  return { seminars, news, routePrefix };
}

const OptionalLink = ({ to, className, children }: { to: string | null; className: string; children: ReactNode }) =>
  to ? (
    <Link to={to} className={className}>
      {children}
    </Link>
  ) : (
    <div className={className}>{children}</div>
  );

const SeminarRow = ({ item }: { item: SeminarCatalogItem }) => (
  <OptionalLink to={item.detailPath} className="flex items-center gap-3">
    <span className="w-[50px] shrink-0 rounded-[10px] bg-[#0F3A33] py-1.5 text-center text-[13px] font-extrabold text-app-main">
      {seminarDDayLabel(seminarDDay(item.scheduledAt)) || "예정"}
    </span>
    <span className="min-w-0 flex-1">
      <span className="line-clamp-2 text-[14px] font-extrabold leading-[1.35]">{item.title}</span>
      <span className="mt-0.5 block truncate text-[12px] text-web-muted">
        {[item.organizerName, formatSeminarDate(item.scheduledAt)].filter(Boolean).join(" · ")}
      </span>
    </span>
  </OptionalLink>
);

const NewsCard = ({ articles }: { articles: FeedArticle[] }) => (
  <section className={`${DARK_CARD_CLASS} gap-3`}>
    <h2 className="text-[17px] font-extrabold">텐투텐 AI 추천 소식</h2>
    {articles.map((article, index) => (
      <OptionalLink
        key={article.id}
        to={article.detailPath}
        className="flex gap-2.5 text-[14px] font-medium leading-[1.45] text-[#DCE4E2]"
      >
        <span className="font-extrabold text-app-main">{index + 1}</span>
        <span className="line-clamp-2">{article.title}</span>
      </OptionalLink>
    ))}
  </section>
);

/** 오른쪽 여백: 모집 중인 설명회, AI 추천 소식, 학원용 안내 */
const InfoPanel = () => {
  const location = useLocation();
  const { seminars, news, routePrefix } = usePanelData();
  const needsLogin = isLoginRequiredError(seminars.error);

  const renderSeminars = () => {
    if (seminars.isPending) return <p className="text-[13px] text-web-muted">설명회를 불러오고 있어요.</p>;
    if (needsLogin) return <p className="text-[13px] text-web-muted">로그인하면 모집 중인 설명회를 볼 수 있어요.</p>;
    if (seminars.isError) return <p className="text-[13px] text-web-muted">설명회를 불러오지 못했어요.</p>;
    if (seminars.data.length === 0) return <p className="text-[13px] text-web-muted">모집 중인 설명회가 아직 없어요.</p>;
    return seminars.data.map((item) => <SeminarRow key={item.key} item={item} />);
  };

  return (
    <div className="flex h-fit w-full max-w-[340px] flex-col gap-4">
      <section className={`${DARK_CARD_CLASS} gap-3.5`}>
        <div className="flex items-baseline justify-between gap-2">
          <h2 className="text-[17px] font-extrabold">우리 동네 설명회</h2>
          <span className="shrink-0 text-[12px] text-web-muted">모집 중</span>
        </div>
        {renderSeminars()}
        {needsLogin ? (
          <Link to={loginPathFrom(location)} className={LINK_CLASS}>
            로그인 · 가입 ›
          </Link>
        ) : (
          <Link to={`${routePrefix}/explore?tab=seminar`} className={LINK_CLASS}>
            설명회 전체 보기 ›
          </Link>
        )}
      </section>

      {news.data && news.data.length > 0 && <NewsCard articles={news.data} />}

      <section className={`${CARD_CLASS} gap-2 bg-gradient-to-br from-app-main to-[#2FC6E0] text-app-ink`}>
        <h2 className="text-[17px] font-extrabold">원장님이신가요?</h2>
        <p className="break-keep text-[14px] font-medium leading-[1.5]">
          설명회 기획·모객·현장 운영까지 텐투텐이 함께합니다.
        </p>
        <a href={STAGE_URL} target="_blank" rel="noopener noreferrer" className="text-[14px] font-extrabold">
          설명회 대행 문의 ›
        </a>
      </section>
    </div>
  );
};

export default InfoPanel;
