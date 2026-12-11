export const locales = ["ko", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";
export const LOCALE_COOKIE = "lang";

export const hasLocale = (value: string): value is Locale => (locales as readonly string[]).includes(value);

const ko = {
  meta: {
    title: "Parable — 생각을 적으면, 위키가 됩니다",
    description:
      "두서없이 적은 메모를 AI가 PARA로 분류하고 다듬어, 내 GitHub 저장소에 Markdown 위키로 쌓아 주는 macOS 앱.",
    ogDescription: "생각을 적으면, AI가 정리해서 내 GitHub 저장소에 위키로 쌓아 주는 macOS 앱.",
    ogLocale: "ko_KR",
  },
  nav: { how: "동작 방식", features: "기능", releases: "릴리즈", download: "다운로드" },
  switchLang: { label: "English", href: "/en" },
  hero: {
    announce: "새 버전 릴리즈 노트",
    titleLines: ["생각을 적으면,", "위키가 됩니다."],
    lede: ["두서없이 적은 메모를 AI가 PARA로 분류하고 다듬어,", "내 GitHub 저장소에 평범한 Markdown으로 쌓아 줘요."],
    download: "Mac용 다운로드",
    releases: "GitHub 릴리즈",
    siliconOnly: "Apple Silicon 전용",
    macos: "macOS 13 이상",
    notarized: "Apple 공증 완료",
  },
  section: {
    eyebrow: "기록 한 번, 정리는 Parable이",
    titleLines: ["어디에 둘지 고민하는 시간을", "기록하는 시간으로."],
  },
  features: {
    capture: {
      mention: "@Areas/재테크",
      input: "ISA 계좌 만기 2029년",
      files: ["논문.pdf", "화이트보드.jpg"],
      title: "그냥 적으세요",
      body: ["한 줄 메모, 회의록, PDF, 사진까지. 위치를 정하고 싶으면 ", "로 지정하면 돼요."],
    },
    para: {
      rows: ["마감이 있는 일", "꾸준히 돌보는 영역", "관심 주제·자료", "끝난 것들"],
      title: "PARA로 알아서 분류",
      body: "AI가 분류와 형식을 정하고, 애매할 때만 선택지로 짧게 한 번 물어봐요.",
    },
    git: {
      title: "내 GitHub에, 평범한 Markdown으로",
      body: "모든 기록은 내 저장소의 Markdown 파일이에요. 앱이 없어도 그대로 읽을 수 있어요.",
    },
    keys: { search: "노트 검색", find: "노트 안 찾기", more: ["링크와 그래프", "캘린더", "자동 시각화", "앱 안에서 자동 업데이트"] },
  },
  trust: {
    notarized: { title: "Apple 공증", body: "Developer ID로 서명하고 Apple 공증을 받은 앱이에요." },
    updates: { title: "서명된 업데이트", body: "업데이트 파일은 앱에 내장된 공개키로 서명을 확인한 뒤에만 설치돼요." },
    verify: { title: "검증 가능한 릴리즈", body: ["릴리즈마다 ", "와 SBOM(CycloneDX)을 함께 올려요."] },
    needs: { title: "준비물", body: "GitHub 계정과 로그인된 Claude Code가 있으면 바로 시작할 수 있어요." },
  },
  final: { titleLines: ["오늘 떠오른 생각부터", "적어 보세요."] },
  footer: { notes: "릴리즈 노트" },
  demo: {
    tabsLabel: "Parable 동작 단계",
    windowLabel: "Parable 앱 화면 재현",
    tabs: [
      { label: "적기", hint: "두서없이 한 줄" },
      { label: "묻기", hint: "애매하면 한 번만" },
      { label: "다듬기", hint: "정제된 Markdown" },
      { label: "커밋", hint: "내 GitHub로" },
    ],
    input: "아까 회의에서 다음 주 금요일까지 랜딩 시안 3개 뽑기로 함. 디자이너는 민지",
    nav: { home: "홈", graph: "그래프", calendar: "캘린더" },
    groups: { projects: "프로젝트", areas: "영역", resources: "자료" },
    head: "홈",
    thinking: "핵심을 추리고 분류하는 중…",
    question: "어느 프로젝트의 회의인가요?",
    questionHint: "하나만 골라 주세요.",
    suggested: "추천",
    newProject: "+ 새 프로젝트",
    freeText: "직접 입력",
    cardMeta: "랜딩 시안 킥오프 · 원래 입력 보기",
    cardTime: "오후 2:14",
    cardTitle: "랜딩페이지 시안 킥오프",
    decisions: "결정",
    decision: "랜딩 시안 3종을 만든다",
    todos: "할 일",
    todo: "시안 3개 —",
    assignee: "@민지",
    due: "마감 12/18 (금)",
    committed: "내 GitHub 저장소에 커밋했어요",
    save: "저장 ⏎",
    move: "위치 변경",
    edit: "본문 수정",
    cancel: "취소",
    saveHint: "Enter로 저장",
    placeholder: "생각을 적어 보세요. @로 저장 위치를 정할 수 있어요.",
    location: "위치: 자동",
    sendHint: "Enter 보내기",
    send: "보내기",
  },
};

export type Dictionary = typeof ko;

const en: Dictionary = {
  meta: {
    title: "Parable — Write a thought, get a wiki",
    description:
      "A macOS app that sorts your rough notes with PARA, cleans them up, and commits them as a Markdown wiki to your own GitHub repository.",
    ogDescription: "Write a thought. AI files it as a Markdown wiki in your own GitHub repository.",
    ogLocale: "en_US",
  },
  nav: { how: "How it works", features: "Features", releases: "Releases", download: "Download" },
  switchLang: { label: "한국어", href: "/ko" },
  hero: {
    announce: "Release notes",
    titleLines: ["Write a thought.", "Get a wiki."],
    lede: [
      "Parable sorts your rough notes with PARA, cleans them up,",
      "and commits them as plain Markdown to your own GitHub repository.",
    ],
    download: "Download for Mac",
    releases: "GitHub Releases",
    siliconOnly: "Apple Silicon only",
    macos: "macOS 13 or later",
    notarized: "Notarized by Apple",
  },
  section: {
    eyebrow: "You write it once. Parable files it.",
    titleLines: ["Spend your time writing,", "not deciding where it goes."],
  },
  features: {
    capture: {
      mention: "@Areas/finance",
      input: "Savings account matures in 2029",
      files: ["paper.pdf", "whiteboard.jpg"],
      title: "Just write",
      body: ["A one-liner, meeting notes, a PDF or a photo. To choose where it goes, type ", "."],
    },
    para: {
      rows: ["Work with a deadline", "Ongoing responsibilities", "Topics and references", "Finished and inactive"],
      title: "Sorted with PARA",
      body: "AI picks the category and the format, and asks one short multiple-choice question only when it's unsure.",
    },
    git: {
      title: "Plain Markdown, in your GitHub",
      body: "Every note is a Markdown file in your repository. You can read it without the app.",
    },
    keys: { search: "Search notes", find: "Find in note", more: ["Links & graph", "Calendar", "Auto visuals", "In-app updates"] },
  },
  trust: {
    notarized: { title: "Notarized by Apple", body: "Signed with a Developer ID and notarized by Apple." },
    updates: {
      title: "Signed updates",
      body: "Updates install only after their signature is verified against the public key built into the app.",
    },
    verify: { title: "Verifiable releases", body: ["Every release ships ", " and CycloneDX SBOMs."] },
    needs: { title: "What you need", body: "A GitHub account and Claude Code, signed in." },
  },
  final: { titleLines: ["Start with the thought", "you had today."] },
  footer: { notes: "Release notes" },
  demo: {
    tabsLabel: "How Parable works",
    windowLabel: "Recreation of the Parable app",
    tabs: [
      { label: "Write", hint: "One rough line" },
      { label: "Ask", hint: "Only when unsure" },
      { label: "Refine", hint: "Clean Markdown" },
      { label: "Commit", hint: "To your GitHub" },
    ],
    input: "Meeting earlier: 3 landing page drafts by next Friday. Minji is designing.",
    nav: { home: "Home", graph: "Graph", calendar: "Calendar" },
    groups: { projects: "Projects", areas: "Areas", resources: "Resources" },
    head: "Home",
    thinking: "Picking out the key points and sorting…",
    question: "Which project was this meeting for?",
    questionHint: "Pick one.",
    suggested: "Suggested",
    newProject: "+ New project",
    freeText: "Type an answer",
    cardMeta: "Landing drafts kickoff · View original input",
    cardTime: "2:14 PM",
    cardTitle: "Landing page drafts kickoff",
    decisions: "Decisions",
    decision: "Make three landing page drafts",
    todos: "To-dos",
    todo: "3 drafts —",
    assignee: "@Minji",
    due: "Due Fri 12/18",
    committed: "Committed to your GitHub repository",
    save: "Save ⏎",
    move: "Change location",
    edit: "Edit",
    cancel: "Cancel",
    saveHint: "Enter to save",
    placeholder: "Write a thought. Use @ to choose where it goes.",
    location: "Location: automatic",
    sendHint: "Enter to send",
    send: "Send",
  },
};

export const dictionaries: Record<Locale, Dictionary> = { ko, en };

/** Picks the best supported locale from an Accept-Language header (q-values respected). */
export function matchLocale(header: string | null): Locale {
  if (!header) return defaultLocale;
  const ranked = header
    .split(",")
    .map((part) => {
      const [tag = "", ...params] = part.trim().split(";");
      const q = params.map((p) => p.trim()).find((p) => p.startsWith("q="));
      return { lang: tag.toLowerCase().split("-")[0] ?? "", q: q ? Number(q.slice(2)) || 0 : 1 };
    })
    .filter((x) => x.q > 0)
    .sort((a, b) => b.q - a.q);
  for (const { lang } of ranked) if (hasLocale(lang)) return lang;
  return defaultLocale;
}
