import { Outlet } from "react-router-dom";
import GuestMemberPage from "@/components/guest/GuestMemberPage";
import { useIsGuest } from "@/lib/guest";

/** 로그인해야 쓰는 학부모 화면. 비로그인이면 로그인 화면으로 보내지 않고 그 자리에서 안내한다. */
const ApiMemberGate = () => (useIsGuest() ? <GuestMemberPage /> : <Outlet />);

export default ApiMemberGate;
