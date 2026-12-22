import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes, useLocation } from "react-router-dom";
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { tokenStorage } from "@/lib/api/tokenStorage";
import { LoginSheetProvider, useLoginSheet } from "./LoginSheetContext";

const apply = vi.fn();

const SeminarPage = () => {
  const { promptLoginIfGuest } = useLoginSheet();
  return (
    <button
      onClick={() => {
        if (!promptLoginIfGuest({ action: "신청을", screen: "설명회" })) apply();
      }}
    >
      신청
    </button>
  );
};
const AuthPage = () => <p>{new URLSearchParams(useLocation().search).get("redirect")}</p>;

const renderPage = () =>
  render(
    <MemoryRouter initialEntries={["/p/seminar/7"]}>
      <LoginSheetProvider>
        <Routes>
          <Route path="/p/seminar/:id" element={<SeminarPage />} />
          <Route path="/auth" element={<AuthPage />} />
        </Routes>
      </LoginSheetProvider>
    </MemoryRouter>,
  );

beforeEach(() => {
  localStorage.clear();
  apply.mockClear();
});
afterEach(cleanup);

test("비로그인이 신청하면 시트가 뜨고, 로그인을 누르면 보던 화면을 기억해 이동한다", () => {
  renderPage();
  fireEvent.click(screen.getByText("신청"));
  expect(apply).not.toHaveBeenCalled();

  fireEvent.click(screen.getByText("로그인 · 회원가입"));
  expect(screen.getByText("/p/seminar/7")).toBeTruthy();
});

test("계속 둘러보기를 누르면 시트만 닫힌다", () => {
  renderPage();
  fireEvent.click(screen.getByText("신청"));
  fireEvent.click(screen.getByText("계속 둘러보기"));
  expect(screen.queryByText("로그인 · 회원가입")).toBeNull();
  expect(screen.getByText("신청")).toBeTruthy();
});

test("로그인했으면 시트 없이 바로 신청한다", () => {
  tokenStorage.save({ accessToken: "a", refreshToken: "r" });
  renderPage();
  fireEvent.click(screen.getByText("신청"));
  expect(apply).toHaveBeenCalledTimes(1);
  expect(screen.queryByText("로그인 · 회원가입")).toBeNull();
});
