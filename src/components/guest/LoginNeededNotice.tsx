import symbolImage from "@/assets/web/symbol-grad.svg";
import LoginButton from "./LoginButton";

/** 서버가 로그인한 사용자에게만 주는 목록·상세 자리에 오류 대신 보여 주는 안내 */
const LoginNeededNotice = () => (
  <div className="flex flex-1 flex-col items-center justify-center px-6 py-12 text-center">
    <img src={symbolImage} alt="" className="h-11 w-11" />
    <p className="mt-3 text-title-md font-extrabold text-app-text">로그인하면 볼 수 있어요</p>
    <p className="mt-1.5 text-body-md text-app-text-sub">로그인한 뒤 이 화면으로 바로 돌아와요.</p>
    <LoginButton className="mt-4 px-8" />
  </div>
);

export default LoginNeededNotice;
