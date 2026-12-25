import { Apple, Play } from "lucide-react";
import logoWhite from "@/assets/web/logo-white.svg";
import qrImage from "@/assets/web/qr-app.svg";
import {
  APP_DOWNLOAD_URL,
  INSTAGRAM_URL,
  PRIVACY_URL,
  SERVICE_INTRO_URL,
  STAGE_URL,
  SUPPORT_EMAIL,
} from "@/lib/webLinks";

const EXTERNAL = { target: "_blank", rel: "noopener noreferrer" } as const;

const STORES = [
  { label: "App Store", Icon: Apple },
  { label: "Google Play", Icon: Play },
] as const;

const DownloadCard = () => (
  <div className="flex flex-col items-start gap-[18px] rounded-[20px] border border-[#23413C] bg-web-card p-[18px] min-[1361px]:flex-row min-[1361px]:items-center">
    <img src={qrImage} alt="텐투텐 앱 다운로드 QR" className="h-[104px] w-[104px] shrink-0 rounded-[14px] bg-white p-2" />
    <div className="flex flex-col gap-1.5">
      <span className="text-[13px] font-extrabold text-app-main">휴대폰 카메라로 찍어 보세요</span>
      <span className="text-[18px] font-extrabold">텐투텐 앱 다운로드</span>
      <span className="text-[13px] font-medium text-web-muted">10to10.kr/app</span>
    </div>
  </div>
);

const Footer = () => (
  <footer className="flex flex-col gap-2 border-t border-[#1E2A2B] pt-4 text-[13px] font-medium text-web-muted">
    <p>
      인스타그램{" "}
      <a href={INSTAGRAM_URL} {...EXTERNAL} className="font-bold text-[#DDF7EF]">
        @10to10.kr
      </a>{" "}
      · 문의 <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>
    </p>
    <p>
      <a href={SERVICE_INTRO_URL} {...EXTERNAL}>서비스 소개</a> · <a href={STAGE_URL} {...EXTERNAL}>학원 설명회 대행</a> ·{" "}
      <a href={PRIVACY_URL} {...EXTERNAL}>개인정보처리방침</a>
    </p>
    <p>© 텐투텐(10to10)</p>
  </footer>
);

/** 왼쪽 여백: 브랜드 소개와 앱 다운로드 */
const BrandPanel = () => (
  <div className="flex h-fit w-full max-w-[360px] flex-col gap-7">
    <img src={logoWhite} alt="10to10" className="h-auto w-[132px]" />
    <p className="self-start rounded-full border-[1.5px] border-[#2BB59A] px-4 py-[7px] text-[14px] font-extrabold text-[#DDF7EF]">
      텐투텐 웹 <span className="px-1.5 text-[#4E6B66]">|</span> 학부모 · 학생
    </p>
    <p className="text-[26px] font-extrabold leading-[1.22] tracking-[-0.02em] min-[1361px]:text-[40px]">
      교육 정보,
      <br />
      아직도{" "}
      <span className="text-app-main">
        여기저기
        <br />
        찾아다니세요?
      </span>
    </p>
    <p className="break-keep text-[16px] font-medium leading-[1.6] text-web-sub">
      교육 소식부터 학원 정보, 상담 예약,
      <br className="hidden min-[1361px]:block" /> 설명회 신청까지 앱 하나로 합니다.
    </p>
    <DownloadCard />
    <div className="flex flex-col gap-2.5 min-[1361px]:flex-row">
      {STORES.map(({ label, Icon }) => (
        <a
          key={label}
          href={APP_DOWNLOAD_URL}
          {...EXTERNAL}
          className="flex h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-white text-[15px] font-extrabold text-web-bg min-[1361px]:flex-1"
        >
          <Icon className="h-4 w-4" aria-hidden />
          {label}
        </a>
      ))}
    </div>
    <Footer />
  </div>
);

export default BrandPanel;
