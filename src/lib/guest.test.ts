import { beforeEach, expect, test } from "vitest";
import { ApiError } from "@/lib/api/client";
import { tokenStorage } from "@/lib/api/tokenStorage";
import { isGuestSession, isLoginRequiredError, loginPathFrom, signupPathFrom } from "./guest";

beforeEach(() => localStorage.clear());

test("토큰이 없으면 게스트, 있으면 게스트가 아니다", () => {
  expect(isGuestSession()).toBe(true);
  tokenStorage.save({ accessToken: "a", refreshToken: "r" });
  expect(isGuestSession()).toBe(false);
});

test("401 만 로그인이 필요한 오류로 본다", () => {
  expect(isLoginRequiredError(new ApiError("", 401))).toBe(true);
  expect(isLoginRequiredError(new ApiError("", 500))).toBe(false);
  expect(isLoginRequiredError(new Error("401"))).toBe(false);
  expect(isLoginRequiredError(null)).toBe(false);
});

test("로그인 경로는 검색어까지 포함해 돌아올 주소를 담는다", () => {
  const location = { pathname: "/p/explore", search: "?tab=seminar" };
  const params = new URLSearchParams(loginPathFrom(location).split("?")[1]);
  expect(params.get("redirect")).toBe("/p/explore?tab=seminar");
  expect(new URLSearchParams(signupPathFrom(location).split("?")[1]).get("mode")).toBe("signup");
});
