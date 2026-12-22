// 비로그인 홈에만 나오는 부분: 로고·검색·로그인 헤더와 학년·학교 등록 안내.
import { Search } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import logoBlack from "@/assets/web/logo-black.svg";
import symbolImage from "@/assets/web/symbol-grad.svg";
import { loginPathFrom, signupPathFrom } from "@/lib/guest";

export const GuestHomeHeader = () => {
  const location = useLocation();
  return (
    <header className="sticky top-0 z-40 flex h-14 items-center justify-between border-b border-app-gray-100 bg-white px-5">
      <img src={logoBlack} alt="10to10" className="h-[18px] w-auto" />
      <div className="flex items-center gap-2">
        <Link to="/p/explore" aria-label="검색" className="flex h-10 w-10 items-center justify-center text-app-text">
          <Search className="h-5 w-5" />
        </Link>
        <Link
          to={loginPathFrom(location)}
          className="flex h-[34px] items-center rounded-full bg-app-text px-3.5 text-[13px] font-extrabold text-white"
        >
          로그인 · 가입
        </Link>
      </div>
    </header>
  );
};

export const GuestProfileBanner = () => {
  const location = useLocation();
  return (
    <Link
      to={signupPathFrom(location)}
      className="mx-5 mb-5 mt-1 flex items-center gap-3 rounded-2xl bg-app-mint px-4 py-3.5"
    >
      <img src={symbolImage} alt="" className="h-[34px] w-[34px]" />
      <span className="min-w-0 flex-1 text-body-md font-medium text-[#1D4A41]">
        <b className="font-extrabold">우리 아이 학년·학교</b>를 알려 주시면
        <br />
        맞는 소식만 골라 드려요
      </span>
      <span className="shrink-0 text-[13px] font-extrabold text-app-primary-deep">시작하기 ›</span>
    </Link>
  );
};
