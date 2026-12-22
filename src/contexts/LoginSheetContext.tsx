// 비로그인 상태에서 신청·상담·저장·댓글 같은 행동을 하면 뜨는 로그인 시트.
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import symbolImage from "@/assets/web/symbol-grad.svg";
import { isGuestSession, loginPathFrom } from "@/lib/guest";
import { APP_DOWNLOAD_URL } from "@/lib/webLinks";
import { BottomSheet } from "@/pages/api/explore/common";

export interface LoginReason {
  /** 이어 갈 행동. 조사까지 적는다. 예: "신청을" */
  action: string;
  /** 돌아올 화면 이름. 예: "설명회" */
  screen: string;
}

interface LoginSheetContextValue {
  /** 비로그인이면 로그인 시트를 띄우고 true 를 돌려준다. 로그인했으면 아무 일도 하지 않고 false. */
  promptLoginIfGuest: (reason: LoginReason) => boolean;
}

const LoginSheetContext = createContext<LoginSheetContextValue | null>(null);

export const LoginSheetProvider = ({ children }: { children: ReactNode }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [reason, setReason] = useState<LoginReason | null>(null);
  const close = () => setReason(null);

  // 뒤로가기 등으로 화면이 바뀌면 이전 화면의 안내를 남기지 않는다.
  useEffect(() => setReason(null), [location.pathname]);

  const promptLoginIfGuest = useCallback((next: LoginReason) => {
    if (!isGuestSession()) return false;
    setReason(next);
    return true;
  }, []);
  const value = useMemo(() => ({ promptLoginIfGuest }), [promptLoginIfGuest]);

  const goToLogin = () => {
    close();
    navigate(loginPathFrom(location));
  };

  return (
    <LoginSheetContext.Provider value={value}>
      {children}
      <BottomSheet
        open={reason !== null}
        onClose={close}
        title="로그인 안내"
        className="rounded-t-[28px] px-6 pb-[calc(env(safe-area-inset-bottom)+1.5rem)] pt-3"
      >
        <span aria-hidden className="h-1 w-10 self-center rounded-full bg-app-gray-200" />
        <img src={symbolImage} alt="" className="mt-5 h-11 w-11" />
        <p className="mt-3 text-[21px] font-extrabold leading-[1.35] text-app-text">
          로그인하고
          <br />
          {reason?.action} 이어 가세요
        </p>
        <p className="mt-3 text-body-md text-app-text-sub">
          로그인하면 지금 보던 {reason?.screen} 화면으로 바로 돌아와요.
        </p>
        <button
          type="button"
          onClick={goToLogin}
          className="mt-4 h-[52px] rounded-[14px] bg-app-main text-title-md font-extrabold text-app-ink"
        >
          로그인 · 회원가입
        </button>
        <a
          href={APP_DOWNLOAD_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 flex h-[52px] items-center justify-center rounded-[14px] border border-app-gray-200 text-[15px] font-extrabold text-app-text"
        >
          앱에서 열기
        </a>
        <button type="button" onClick={close} className="mt-2 h-10 text-body-md text-app-text-sub">
          계속 둘러보기
        </button>
      </BottomSheet>
    </LoginSheetContext.Provider>
  );
};

export function useLoginSheet(): LoginSheetContextValue {
  const context = useContext(LoginSheetContext);
  if (!context) throw new Error("useLoginSheet 은 LoginSheetProvider 안에서만 쓸 수 있습니다.");
  return context;
}
