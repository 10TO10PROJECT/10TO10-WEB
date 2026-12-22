import { useLocation, useNavigate } from "react-router-dom";
import { loginPathFrom } from "@/lib/guest";
import { cn } from "@/lib/utils";

/** 로그인한 뒤 지금 화면으로 돌아오는 "로그인 · 회원가입" 버튼 */
const LoginButton = ({ className }: { className?: string }) => {
  const navigate = useNavigate();
  const location = useLocation();
  return (
    <button
      type="button"
      onClick={() => navigate(loginPathFrom(location))}
      className={cn("h-12 rounded-xl bg-app-main text-[15px] font-extrabold text-app-ink", className)}
    >
      로그인 · 회원가입
    </button>
  );
};

export default LoginButton;
