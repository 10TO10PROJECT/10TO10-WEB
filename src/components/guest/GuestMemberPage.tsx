import { useLocation } from "react-router-dom";
import BottomNavigation from "@/components/BottomNavigation";
import AppHeader from "@/components/app/AppHeader";
import qrImage from "@/assets/web/qr-app.svg";
import symbolImage from "@/assets/web/symbol-grad.svg";
import LoginButton from "./LoginButton";

/** 하단 탭으로 바로 여는 화면. 뒤로가기 헤더를 두지 않는다. */
const TAB_ROOT_PATHS: readonly string[] = ["/p/chats", "/p/my"];

/** 로그인해야 쓰는 화면(채팅·마이·시간표·내 예약 등)을 비로그인으로 열었을 때의 안내 */
const GuestMemberPage = () => {
  const { pathname } = useLocation();
  const isTabRoot = TAB_ROOT_PATHS.includes(pathname);

  return (
    <div className="min-h-screen min-h-dvh bg-app-shell">
      <div className="mx-auto min-h-screen min-h-dvh max-w-lg bg-white pb-28">
        {!isTabRoot && <AppHeader title="" divider={false} />}
        <main className={isTabRoot ? "flex flex-col px-6 pt-[72px]" : "flex flex-col px-6 pt-6"}>
          <img src={symbolImage} alt="" className="h-[52px] w-[52px]" />
          <h1 className="mt-3.5 text-[24px] font-extrabold leading-[1.35] text-app-text">
            내 예약 · 시간표 · 관심 학원을
            <br />
            한곳에서 챙겨요
          </h1>
          <p className="mt-3.5 break-keep text-body-md text-app-text-sub">
            로그인하면 설명회 예약, 우리 아이 시간표, 학원 상담 채팅을 이어서 쓸 수 있어요.
          </p>
          <LoginButton className="mt-6 h-[52px] rounded-[14px] text-title-md" />
          <div className="mt-7 flex items-center gap-3.5 rounded-[18px] bg-web-bg p-4 text-web-text">
            <img src={qrImage} alt="앱 다운로드 QR" className="h-[72px] w-[72px] shrink-0 rounded-[10px] bg-white p-1.5" />
            <div>
              <p className="text-[15px] font-extrabold">알림은 앱에서 받아요</p>
              <p className="mt-1 text-[13px] leading-[1.45] text-web-sub">
                설명회 마감 · 상담 답장을
                <br />
                놓치지 않게 알려 드려요
              </p>
            </div>
          </div>
        </main>
      </div>
      <BottomNavigation />
    </div>
  );
};

export default GuestMemberPage;
