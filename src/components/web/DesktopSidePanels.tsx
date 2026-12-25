import { useLocation } from "react-router-dom";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import BrandPanel from "./BrandPanel";
import InfoPanel from "./InfoPanel";

/** 이보다 좁으면 가운데 앱 화면만 보여 준다. */
const DESKTOP_QUERY = "(min-width: 1025px)";
/** 학원·운영자 화면에는 학부모용 안내를 두지 않는다. */
const STAFF_PATH = /^\/(admin|academy|super)(\/|$)/;

// 가운데 앱 화면(32rem) 양옆의 남은 폭. 시트·다이얼로그(z-50 이상)보다 아래에 둔다.
const PANEL_CLASS =
  "fixed inset-y-0 z-10 flex w-[calc(50%-16rem)] overflow-y-auto bg-web-bg py-[clamp(2rem,8vh,4.5rem)] text-web-text scrollbar-hide";

/** PC 웹에서 앱 화면 양옆 여백을 채우는 브랜드·정보 영역 */
const DesktopSidePanels = () => {
  const { pathname } = useLocation();
  const isDesktop = useMediaQuery(DESKTOP_QUERY);
  if (!isDesktop || STAFF_PATH.test(pathname)) return null;

  return (
    <>
      <aside aria-label="텐투텐 소개" className={`${PANEL_CLASS} left-0 justify-end px-7 min-[1361px]:pl-10 min-[1361px]:pr-14`}>
        <BrandPanel />
      </aside>
      <aside aria-label="추천 정보" className={`${PANEL_CLASS} right-0 justify-start px-7 min-[1361px]:pl-14 min-[1361px]:pr-10`}>
        <InfoPanel />
      </aside>
    </>
  );
};

export default DesktopSidePanels;
