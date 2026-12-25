// 비로그인(게스트) 상태 판별과 로그인 화면 경로.
// 둘러보기는 앱 백엔드 방식에서만 지원한다. 기존 방식(Supabase)은 RequireAuth 가 로그인 화면으로 보낸다.
import { useSyncExternalStore } from "react";
import { ApiError, SESSION_EXPIRED_EVENT } from "@/lib/api/client";
import { isApiAuthEnabled } from "@/lib/api/config";
import { tokenStorage } from "@/lib/api/tokenStorage";

const HTTP_UNAUTHORIZED = 401;

export const isGuestSession = (): boolean => isApiAuthEnabled && tokenStorage.accessToken === null;

function subscribe(onChange: () => void): () => void {
  window.addEventListener(SESSION_EXPIRED_EVENT, onChange);
  // 다른 탭에서 로그인·로그아웃한 경우
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(SESSION_EXPIRED_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

/** 로그인하지 않고 둘러보는 중인지 */
export const useIsGuest = (): boolean => useSyncExternalStore(subscribe, isGuestSession);

/** 서버가 로그인한 사용자에게만 주는 정보라서 실패했는지 */
export const isLoginRequiredError = (error: unknown): boolean =>
  error instanceof ApiError && error.status === HTTP_UNAUTHORIZED;

interface LocationLike {
  pathname: string;
  search: string;
}

/** 로그인한 뒤 지금 화면으로 돌아오는 로그인 화면 경로 */
export const loginPathFrom = ({ pathname, search }: LocationLike): string =>
  `/auth?redirect=${encodeURIComponent(`${pathname}${search}`)}`;

export const signupPathFrom = (location: LocationLike): string => `${loginPathFrom(location)}&mode=signup`;
