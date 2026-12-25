export const SITE_URL = "https://omnitools.kr";
export const HOME_TITLE = "OmniTools - 다목적 온라인 도구 모음 플랫폼";
export const HOME_DESCRIPTION =
  "글자 수 세기, 이미지 크기 조절, QR 코드, JSON 정리, 단위·날짜·부가세 계산 등 설치 없이 브라우저에서 쓰는 온라인 도구 모음입니다.";

export const toolPath = (id: string) => `/tools/${id}/`;
export const toolTitle = (koreanName: string) => `${koreanName} - OmniTools`;

export const toolIdFromPath = (pathname: string) =>
  pathname.match(/^\/tools\/([a-z0-9-]+)\/?$/)?.[1] ?? null;

// 새 탭 열기 등 보조 클릭은 브라우저 기본 동작에 맡깁니다.
export const isPlainClick = (e: { button: number; metaKey: boolean; ctrlKey: boolean; shiftKey: boolean; altKey: boolean }) =>
  e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey;

export const SITE_PAGES = [
  { href: "/guide/", label: "가이드" },
  { href: "/about.html", label: "소개" },
  { href: "/contact.html", label: "문의" },
  { href: "/terms.html", label: "이용약관" },
  { href: "/privacy.html", label: "개인정보처리방침" },
];
