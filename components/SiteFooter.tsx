const ISSUES_URL = 'https://github.com/kgyujin/cookie-run-ovenbreak-combination-generator/issues';

/**
 * 화면 맨 아래 비공식 팬 콘텐츠 고지 (편집 화면, 보기 전용 화면 공통. 이미지 저장 대상이 아님).
 * 데브시스터즈 유저 콘텐츠 규정이 콘텐츠에 정해진 면책 문구를 표기하도록 요구한다. 문구는 규정 원문 그대로 두고 바꾸지 않는다.
 * 배경을 사용자가 고르므로 글자 뒤에 반투명 바탕을 깐다.
 */
export default function SiteFooter() {
  return (
    <footer className="px-3 pb-6 sm:px-8 sm:pb-8">
      <div className="mx-auto max-w-[1680px] space-y-1 rounded-xl bg-surface-cream/85 px-4 py-3 text-center text-caption text-ink-muted shadow-e2 backdrop-blur-md">
        <p>쿠오븐 조합표 생성기는 쿠키런: 오븐브레이크 팬이 비상업 목적으로 만든 도구예요.</p>
        <p>
          이 콘텐츠는 데브시스터즈의 제휴, 후원 또는 승인을 받지 않은 콘텐츠입니다.{' '}
          <span lang="en">This content is not affiliated, sponsored or approved by Devsisters.</span>
        </p>
        <p>
          게임 이미지와 명칭의 권리는 데브시스터즈에 있어요. 문제가 되는 자료는{' '}
          <a href={ISSUES_URL} target="_blank" rel="noopener noreferrer" className="text-ink underline underline-offset-2">
            알려 주시면<span className="sr-only"> (GitHub 이슈, 새 창)</span>
          </a>{' '}
          바로 내릴게요.
        </p>
        {/* 쿠키런 글꼴 라이선스가 웹 페이지 등에 넣어 쓸 때 출처 표기를 요구한다 (README의 그 밖의 자료) */}
        <p>꾸미기의 쿠키런 글꼴은 데브시스터즈에서 제작한 ‘쿠키런 글꼴’이에요.</p>
      </div>
    </footer>
  );
}
