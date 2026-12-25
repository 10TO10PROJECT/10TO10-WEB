import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";
import { ApiError, apiRequest, SESSION_EXPIRED_EVENT } from "./client";
import { tokenStorage } from "./tokenStorage";

const unauthorized = () => new Response(JSON.stringify({ message: "Unauthorized" }), { status: 401 });

describe("apiRequest 의 401 처리", () => {
  const onExpired = vi.fn();
  beforeEach(() => {
    localStorage.clear();
    onExpired.mockClear();
    window.addEventListener(SESSION_EXPIRED_EVENT, onExpired);
  });
  afterEach(() => {
    window.removeEventListener(SESSION_EXPIRED_EVENT, onExpired);
    vi.unstubAllGlobals();
  });

  test("비로그인이면 세션 만료를 알리지 않고 로그인 필요 오류를 던진다", async () => {
    const fetchMock = vi.fn(async () => unauthorized());
    vi.stubGlobal("fetch", fetchMock);

    const error = await apiRequest("/api/v2/feed").catch((caught: unknown) => caught);

    expect(error).toBeInstanceOf(ApiError);
    expect(error).toMatchObject({ status: 401, message: "로그인이 필요합니다." });
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(onExpired).not.toHaveBeenCalled();
  });

  test("로그인 상태에서 토큰 갱신까지 실패하면 토큰을 지우고 만료를 알린다", async () => {
    tokenStorage.save({ accessToken: "a", refreshToken: "r" });
    vi.stubGlobal("fetch", vi.fn(async () => unauthorized()));

    await expect(apiRequest("/api/v2/feed")).rejects.toMatchObject({ status: 401 });

    expect(tokenStorage.accessToken).toBeNull();
    expect(onExpired).toHaveBeenCalledTimes(1);
  });
});
