import LoginButton from "./LoginButton";

// 가려진 댓글 자리에 놓는 글. 실제 댓글을 흐리게만 하면 개발자 도구로 읽을 수 있어 쓰지 않는다.
const PLACEHOLDER_COMMENTS = [
  "로그인하면 나머지 댓글을 볼 수 있어요. 로그인하면 나머지 댓글을 볼 수 있어요.",
  "로그인하면 나머지 댓글을 볼 수 있어요.",
  "로그인하면 나머지 댓글을 볼 수 있어요. 함께 이야기를 나눠 보세요.",
  "함께 이야기를 나눠 보세요.",
  "로그인하면 나머지 댓글을 보고 참여할 수 있어요.",
];

/** 비로그인 댓글 영역: 흐린 댓글 자리 위에 로그인 안내 카드를 겹친다. */
const GuestCommentGate = ({ hiddenCount }: { hiddenCount: number }) => (
  <div className="grid px-5 pb-8 pt-2">
    {hiddenCount > 0 && (
      <div aria-hidden className="pointer-events-none col-start-1 row-start-1 select-none space-y-3 blur-[4px]">
        {PLACEHOLDER_COMMENTS.map((text) => (
          <p key={text} className="rounded-[14px] bg-app-gray-50 p-3.5 text-body-md text-app-gray-800">
            {text}
          </p>
        ))}
      </div>
    )}
    <div className="relative col-start-1 row-start-1 flex flex-col self-center rounded-[20px] bg-white p-5 text-center shadow-[0_8px_30px_rgba(0,0,0,0.14)]">
      <p className="text-title-md font-extrabold text-app-text">
        {hiddenCount > 0 ? `댓글 ${hiddenCount}개 더 보기` : "댓글로 이야기를 나눠 보세요"}
      </p>
      <p className="mt-2.5 text-caption-lg text-app-text-sub">로그인하면 전체 댓글을 보고 참여할 수 있어요</p>
      <LoginButton className="mt-3 w-full" />
    </div>
  </div>
);

export default GuestCommentGate;
