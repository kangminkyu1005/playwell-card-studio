/* eslint-disable @next/next/no-img-element */
"use client";

import {
  ArrowLeft,
  ArrowRight,
  AtSign,
  Bot,
  Check,
  Code2,
  Copy,
  ExternalLink,
  Gamepad2,
  IdCard,
  Medal,
  Palette,
  QrCode,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Trophy,
  UserRound,
  WalletCards,
  X,
  Play,
} from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import { useEffect, useMemo, useRef, useState } from "react";

type CardId = "wallet" | "pilot" | "competition" | "game" | "minimal";
type FilterId = "all" | "class" | "competition" | "portfolio";
type EditorTab = "profile" | "style" | "links";

type CardOption = {
  id: CardId;
  title: string;
  eyebrow: string;
  short: string;
  description: string;
  audience: string;
  category: Exclude<FilterId, "all">;
  features: string[];
  Icon: typeof WalletCards;
};

type Profile = {
  name: string;
  organization: string;
  team: string;
  role: string;
  intro: string;
  instagram: string;
  youtube: string;
  portfolio: string;
};

const CARD_OPTIONS: CardOption[] = [
  {
    id: "wallet",
    title: "디지털 월렛",
    eyebrow: "OFFICIAL ID",
    short: "차분하고 신뢰감 있는 공식 학생증",
    description:
      "모바일 월렛의 정돈된 정보 구조를 바탕으로 소속과 역할을 또렷하게 보여주는 프리미엄 디지털 ID입니다.",
    audience: "공식 프로필 · 강사 · 발표자",
    category: "portfolio",
    features: ["모바일 월렛형 레이아웃", "앞·뒷면 정보 분리", "통합 프로필 QR"],
    Icon: WalletCards,
  },
  {
    id: "pilot",
    title: "로봇 파일럿",
    eyebrow: "ROBOT PILOT",
    short: "센서와 회로에서 영감을 받은 미래형 ID",
    description:
      "딥 네이비 패널, 회로 라인, 상태 표시를 활용해 로봇을 조종하고 코드를 설계하는 학생의 정체성을 표현합니다.",
    audience: "로봇·코딩 수업 학생",
    category: "class",
    features: ["회로 패턴 인터페이스", "파일럿 번호와 상태 표시", "기술 역할 강조"],
    Icon: Bot,
  },
  {
    id: "competition",
    title: "대회 팀 패스",
    eyebrow: "TEAM PASS",
    short: "팀과 종목을 선명하게 보여주는 선수 패스",
    description:
      "로봇대회 참가 패스의 구조에 팀 컬러와 메달 배지를 더해 팀 소속감과 전문성을 강조합니다.",
    audience: "WRO · RoboCup 참가팀",
    category: "competition",
    features: ["대회명·팀명 중심 구성", "역할 및 메달 배지", "팀 프로필 QR"],
    Icon: Trophy,
  },
  {
    id: "game",
    title: "메이커 게임 카드",
    eyebrow: "MAKER LEVEL",
    short: "레벨과 스킬로 나를 소개하는 성장 카드",
    description:
      "게임 캐릭터 카드처럼 레벨, 경험치, 관심 기술을 보여주어 어린 학생도 재미있게 자기소개를 완성할 수 있습니다.",
    audience: "초등학생 · 입문반",
    category: "class",
    features: ["레벨·경험치 표현", "로봇 메이커 아바타", "관심 기술 스킬 태그"],
    Icon: Gamepad2,
  },
  {
    id: "minimal",
    title: "크리에이터 명함",
    eyebrow: "CREATOR CARD",
    short: "작품과 채널 공유에 집중한 미니멀 카드",
    description:
      "넉넉한 여백과 명확한 링크 버튼을 사용해 포트폴리오, YouTube, Instagram을 빠르게 공유합니다.",
    audience: "포트폴리오 · 작품 발표",
    category: "portfolio",
    features: ["간결한 정보 구조", "SNS 바로가기", "작품 포트폴리오 중심"],
    Icon: IdCard,
  },
];

const ACCENTS = [
  { id: "teal", name: "플레이웰 틸", value: "#038B78" },
  { id: "blue", name: "서킷 블루", value: "#2569C0" },
  { id: "coral", name: "시그널 코랄", value: "#FD744D" },
  { id: "yellow", name: "파워 옐로", value: "#FDCD34" },
];

const INITIAL_PROFILE: Profile = {
  name: "김플레이",
  organization: "PLAYWELL 죽전",
  team: "K.F.C. MAKERS",
  role: "ROBOT CREATOR",
  intro: "상상한 로봇을 코드로 움직입니다.",
  instagram: "https://instagram.com/playwell",
  youtube: "https://youtube.com/@playwell",
  portfolio: "https://playwell.example.com/maker",
};

const FILTERS: { id: FilterId; label: string }[] = [
  { id: "all", label: "전체" },
  { id: "class", label: "수업용" },
  { id: "competition", label: "대회용" },
  { id: "portfolio", label: "개인·작품용" },
];

function getInitials(name: string) {
  const normalized = name.trim();
  return normalized ? normalized.slice(0, 2).toUpperCase() : "PW";
}

function CardPreview({
  option,
  profile,
  accent,
  side,
  compact = false,
}: {
  option: CardOption;
  profile: Profile;
  accent: string;
  side: "front" | "back";
  compact?: boolean;
}) {
  const qrValue = profile.portfolio || profile.youtube || profile.instagram || "https://playwell.example.com";
  const cardNumber = option.id === "competition" ? "2026 · TEAM 07" : "PW · 260814";

  return (
    <div
      className={`digital-card card-${option.id} ${compact ? "is-compact" : ""} ${side === "back" ? "is-flipped" : ""}`}
      style={{ "--card-accent": accent } as React.CSSProperties}
      aria-label={`${option.title} ${side === "front" ? "앞면" : "뒷면"} 미리보기`}
    >
      <div className="card-rotator">
        <div className="card-surface card-surface-front" aria-hidden={side === "back"}>
          <div className="card-grid" aria-hidden="true" />
          <div className="card-glow" aria-hidden="true" />
          <div className="card-face card-front">
            <div className="card-topline">
              <span className="card-logo-safe"><img src="/playwell-logo.png" alt="PLAYWELL" /></span>
              <span className="card-status"><i /> ACTIVE</span>
            </div>
            <div className="card-main">
              <div className="card-avatar" aria-hidden="true">
                {option.id === "game" ? <Bot size={compact ? 20 : 29} /> : getInitials(profile.name)}
              </div>
              <div className="card-identity">
                <span className="card-eyebrow">{option.eyebrow}</span>
                <strong>{profile.name || "이름을 입력하세요"}</strong>
                <span>{profile.role || "역할을 입력하세요"}</span>
              </div>
            </div>
            {option.id === "game" && (
              <div className="level-bar"><span>LV. 07</span><i><b /></i><span>72%</span></div>
            )}
            <div className="card-bottomline">
              <div>
                <span>TEAM / GROUP</span>
                <strong>{profile.team || profile.organization || "PLAYWELL"}</strong>
              </div>
              <div className="card-number">
                <span>{option.id === "competition" ? "EVENT ID" : "MEMBER ID"}</span>
                <strong>{cardNumber}</strong>
              </div>
            </div>
            {option.id === "competition" && <span className="medal-mark" aria-label="대회 참가 배지"><Medal /></span>}
            {option.id === "wallet" && <span className="wallet-chip" aria-hidden="true" />}
          </div>
        </div>
        <div className="card-surface card-surface-back" aria-hidden={side === "front"}>
          <div className="card-grid" aria-hidden="true" />
          <div className="card-glow" aria-hidden="true" />
          <div className="card-face card-back">
            <div className="back-copy">
              <span className="card-eyebrow">MY ROBOT STORY</span>
              <strong>{profile.intro || "나를 소개하는 한 문장을 입력하세요."}</strong>
              <p>{profile.organization || "PLAYWELL"} · {profile.team || "ROBOTICS TEAM"}</p>
              <div className="social-row">
                {profile.instagram && <span><AtSign size={compact ? 11 : 14} /> Instagram</span>}
                {profile.youtube && <span><Play size={compact ? 11 : 14} /> YouTube</span>}
                {profile.portfolio && <span><Code2 size={compact ? 11 : 14} /> Portfolio</span>}
              </div>
            </div>
            <div className="qr-panel">
              <QRCodeSVG value={qrValue} size={compact ? 62 : 98} level="M" bgColor="#ffffff" fgColor="#001E41" marginSize={1} title="프로필 링크 QR 코드" />
              <span>SCAN PROFILE</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function generatePrompt(option: CardOption, profile: Profile, accentName: string) {
  const instagram = profile.instagram.trim();
  const youtube = profile.youtube.trim();
  const portfolio = profile.portfolio.trim();
  const qrTarget = portfolio || youtube || instagram;

  return `Google Stitch AI에서 모바일 우선 디지털 프로필 ID 카드 웹앱의 UI와 화면 흐름을 만들어 주세요.

[프로젝트 목표]
- 학생 한 명의 소속, 팀, 역할, 자기소개와 활동 링크를 한 장의 디지털 ID 카드로 보여줍니다.
- 정적인 이미지가 아니라 앞면·뒷면 전환과 링크 공유가 가능한 반응형 웹앱 화면으로 설계합니다.
- 아래 학생 입력값을 예시 문구로 그대로 사용하고, 임의의 이름·연락처·카드 번호를 추가하지 마세요.

[학생이 선택하고 입력한 내용]
- 카드 유형: ${option.title} (${option.eyebrow})
- 카드 표현 방식: ${option.description}
- 사용 목적: ${option.audience}
- 포인트 색상: ${accentName}
- 소속: ${profile.organization.trim() || "미입력"}
- 팀명: ${profile.team.trim() || "미입력"}
- 이름: ${profile.name.trim() || "미입력"}
- 역할: ${profile.role.trim() || "미입력"}
- 한 줄 소개: ${profile.intro.trim() || "미입력"}
- Instagram: ${instagram || "미입력 — 버튼 표시하지 않음"}
- YouTube: ${youtube || "미입력 — 버튼 표시하지 않음"}
- 포트폴리오: ${portfolio || "미입력 — 버튼 표시하지 않음"}
- QR 연결 주소: ${qrTarget || "연결할 주소 없음 — 비활성 상태로 표시"}

[구성할 화면]
1. 한 화면 안에 디지털 ID 카드와 주요 동작 버튼을 배치합니다. 첫 진입 시 카드 앞면을 보여주세요.
2. 앞면에는 소속, 팀명, 이름, 역할을 표시합니다. 별도의 이미지 영역은 기본으로 만들지 말고, 추후 학생이 필요한 경우 원하는 이미지를 선택해 추가할 수 있도록 정보 구조를 유연하게 구성합니다.
3. 뒷면에는 한 줄 소개, 입력된 활동 링크 버튼, 위 QR 연결 주소를 사용하는 QR 영역을 표시합니다.
4. 카드 아래에는 ‘카드 뒤집기’, ‘링크 복사’, ‘프로필 공유’ 버튼을 배치합니다.

[필수 상호작용]
- 카드 자체 또는 ‘카드 뒤집기’ 버튼을 누르면 앞면과 뒷면이 부드러운 3D 회전으로 전환되어야 합니다.
- 실제 주소가 입력된 링크 버튼만 표시하고, 누르면 해당 주소를 새 탭에서 열도록 구성합니다.
- QR 연결 주소는 포트폴리오, YouTube, Instagram 순서로 우선 사용합니다. 주소가 하나도 없으면 QR을 만들지 말고 ‘링크 준비 중’ 상태를 보여주세요.
- ‘링크 복사’ 실행 후에는 버튼 문구 또는 토스트로 복사 완료 상태를 보여주세요.
- ‘프로필 공유’는 Web Share API 사용 상태와 지원하지 않는 환경의 링크 복사 대체 상태를 함께 설계합니다.
- 로딩, 링크 없음, 복사 완료처럼 사용자가 확인해야 하는 상태를 화면에 포함합니다.

[반응형·사용성]
- 360px 너비의 모바일 화면을 기준으로 만들고 태블릿과 데스크톱에서는 카드가 과도하게 늘어나지 않도록 중앙 정렬합니다.
- 긴 이름과 팀명에도 내용이 잘리거나 화면 밖으로 넘치지 않아야 합니다.
- 모든 터치 버튼은 최소 44px 높이, 읽기 쉬운 대비, 명확한 포커스 상태를 갖게 합니다.
- 금융 서비스로 오해할 수 있는 결제 기능, 카드 번호, 잔액 정보는 넣지 마세요.

[Stitch 결과물 요청]
- 모바일 메인 화면과 데스크톱 반응형 화면을 생성해 주세요.
- 카드 앞면, 카드 뒷면, 링크 없음, 복사 완료, 공유 대체 상태를 연결된 화면 또는 인터랙션 상태로 보여주세요.
- 학생이 이름, 소속, 팀명, 역할, 소개, 링크, 포인트 색상을 나중에 쉽게 교체할 수 있는 구조로 정리해 주세요.
- 로그인, 관리자 대시보드, 쇼핑 기능, 불필요한 소개 섹션은 추가하지 마세요.

[시각 표현 범위]
- 선택한 카드 유형과 포인트 색상을 바탕으로 로봇·코딩 활동을 알아볼 수 있는 디지털 ID로 표현합니다.
- 특정 서비스 전용 디자인 스킬, 내부 디자인 시스템, 외부에서 접근할 수 없는 지침은 참조하지 마세요.`;
}

export default function Home() {
  const [filter, setFilter] = useState<FilterId>("all");
  const [detailId, setDetailId] = useState<CardId | null>(null);
  const [selectedId, setSelectedId] = useState<CardId>("pilot");
  const [accentId, setAccentId] = useState("teal");
  const [profile, setProfile] = useState<Profile>(INITIAL_PROFILE);
  const [editorTab, setEditorTab] = useState<EditorTab>("profile");
  const [previewSide, setPreviewSide] = useState<"front" | "back">("front");
  const [modalSide, setModalSide] = useState<"front" | "back">("front");
  const [promptText, setPromptText] = useState("");
  const [copied, setCopied] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  const customizerRef = useRef<HTMLDivElement>(null);
  const promptRef = useRef<HTMLDivElement>(null);

  const selectedOption = CARD_OPTIONS.find((item) => item.id === selectedId) ?? CARD_OPTIONS[1];
  const detailOption = CARD_OPTIONS.find((item) => item.id === detailId) ?? null;
  const accent = ACCENTS.find((item) => item.id === accentId) ?? ACCENTS[0];
  const filteredOptions = useMemo(
    () => filter === "all" ? CARD_OPTIONS : CARD_OPTIONS.filter((item) => item.category === filter),
    [filter],
  );

  useEffect(() => {
    let parsed: { profile?: Profile; selectedId?: CardId; accentId?: string } | null = null;
    try {
      const saved = window.localStorage.getItem("playwell-card-studio");
      if (saved) parsed = JSON.parse(saved) as { profile?: Profile; selectedId?: CardId; accentId?: string };
    } catch {
      parsed = null;
    }
    const frame = window.requestAnimationFrame(() => {
      if (parsed) {
        if (parsed.profile) setProfile(parsed.profile);
        if (parsed.selectedId && CARD_OPTIONS.some((item) => item.id === parsed.selectedId)) setSelectedId(parsed.selectedId);
        if (parsed.accentId && ACCENTS.some((item) => item.id === parsed.accentId)) setAccentId(parsed.accentId);
      }
      setHydrated(true);
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    window.localStorage.setItem("playwell-card-studio", JSON.stringify({ profile, selectedId, accentId }));
  }, [profile, selectedId, accentId, hydrated]);

  useEffect(() => {
    if (!detailId) return;
    const handleKey = (event: KeyboardEvent) => event.key === "Escape" && setDetailId(null);
    document.body.classList.add("modal-open");
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.classList.remove("modal-open");
      window.removeEventListener("keydown", handleKey);
    };
  }, [detailId]);

  const updateProfile = (key: keyof Profile, value: string) => setProfile((current) => ({ ...current, [key]: value }));

  const chooseDesign = (id: CardId) => {
    setSelectedId(id);
    setDetailId(null);
    setPreviewSide("front");
    window.setTimeout(() => customizerRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 80);
  };

  const copyPrompt = async () => {
    const nextPrompt = promptText || generatePrompt(selectedOption, profile, accent.name);
    setPromptText(nextPrompt);
    try {
      await navigator.clipboard.writeText(nextPrompt);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const createAndCopyPrompt = async () => {
    const nextPrompt = generatePrompt(selectedOption, profile, accent.name);
    setPromptText(nextPrompt);
    window.setTimeout(() => promptRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 80);
    try {
      await navigator.clipboard.writeText(nextPrompt);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const resetEditor = () => {
    setProfile(INITIAL_PROFILE);
    setSelectedId("pilot");
    setAccentId("teal");
    setEditorTab("profile");
    setPreviewSide("front");
    setPromptText("");
  };

  return (
    <main>
      <header className="site-header">
        <a className="brand-link" href="#top" aria-label="PLAYWELL CARD STUDIO 처음으로">
          <img src="/playwell-logo.png" alt="PLAYWELL" /><span>CARD STUDIO</span>
        </a>
        <nav aria-label="주요 메뉴">
          <a href="#gallery">디자인 선택</a><a href="#customizer">카드 꾸미기</a>
          <a className="nav-action" href="#customizer">시작하기 <ArrowRight size={16} /></a>
        </nav>
      </header>

      <section className="hero" id="top">
        <div className="hero-decoration hero-dot-a" aria-hidden="true" /><div className="hero-decoration hero-dot-b" aria-hidden="true" />
        <div className="hero-copy">
          <span className="section-kicker"><Sparkles size={16} /> PLAYWELL DIGITAL ID LAB</span>
          <h1>나를 표현하는<br /><em>디지털 카드</em>를<br />골라보세요</h1>
          <p>완성도 높은 카드 디자인을 둘러보고, 내 정보를 실시간으로 적용한 뒤 Stitch AI에서 화면 제작에 바로 사용할 프롬프트를 완성합니다.</p>
          <div className="hero-actions">
            <a className="primary-button" href="#gallery">카드 둘러보기 <ArrowRight size={18} /></a>
            <a className="text-button" href="#how">어떻게 만드나요?</a>
          </div>
          <div className="hero-steps" id="how">
            <span><b>01</b> 디자인 선택</span><i /><span><b>02</b> 실시간 꾸미기</span><i /><span><b>03</b> Stitch 프롬프트</span>
          </div>
        </div>
        <div className="hero-stage" aria-label="로봇 파일럿 카드 예시">
          <div className="phone-shell">
            <div className="phone-speaker" />
            <div className="phone-screen">
              <div className="phone-head"><span>MY CARD</span><span className="phone-battery">●●●</span></div>
              <CardPreview option={CARD_OPTIONS[1]} profile={INITIAL_PROFILE} accent="#038B78" side="front" />
              <div className="phone-card-meta"><strong>로봇 파일럿</strong><span>ROBOT PILOT ID</span></div>
              <button type="button" tabIndex={-1}>카드 자세히 보기 <ArrowRight size={16} /></button>
            </div>
          </div>
          <span className="floating-chip chip-code"><Code2 size={17} /> CODE READY</span>
          <span className="floating-chip chip-verified"><ShieldCheck size={17} /> VERIFIED</span>
        </div>
      </section>

      <section className="gallery-section">
        <div className="section-heading" id="gallery">
          <div><span className="section-kicker">01 · DESIGN SHOWROOM</span><h2>어떤 카드가 나와 어울릴까요?</h2><p>쇼핑하듯 둘러보고, 마음에 드는 카드를 눌러 실제 적용 모습을 확인하세요.</p></div>
          <div className="filter-tabs" role="tablist" aria-label="카드 용도 필터">
            {FILTERS.map((item) => <button type="button" role="tab" aria-selected={filter === item.id} className={filter === item.id ? "is-active" : ""} onClick={() => setFilter(item.id)} key={item.id}>{item.label}</button>)}
          </div>
        </div>
        <div className="product-grid">
          {filteredOptions.map((option, index) => {
            const Icon = option.Icon;
            return (
              <article className={`product-card ${selectedId === option.id ? "is-selected" : ""}`} key={option.id}>
                <button className="product-preview" type="button" onClick={() => { setDetailId(option.id); setModalSide("front"); }} aria-label={`${option.title} 상세 미리보기 열기`}>
                  <span className="product-badge"><Icon size={14} /> {option.eyebrow}</span>
                  <CardPreview option={option} profile={INITIAL_PROFILE} accent={ACCENTS[index % ACCENTS.length].value} side="front" compact />
                  <span className="preview-hover">미리보기 <ArrowRight size={15} /></span>
                </button>
                <div className="product-info">
                  <div><span>{option.audience}</span><h3>{option.title}</h3><p>{option.short}</p></div>
                  <div className="product-actions">
                    <button type="button" onClick={() => { setDetailId(option.id); setModalSide("front"); }}>자세히 보기</button>
                    <button className="choose-button" type="button" onClick={() => chooseDesign(option.id)}>{selectedId === option.id ? <><Check size={15} /> 선택됨</> : <>선택 <ArrowRight size={15} /></>}</button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="customizer-section">
        <div className="section-heading customizer-title" id="customizer" ref={customizerRef}>
          <div><span className="section-kicker">02 · LIVE CUSTOMIZER</span><h2>선택한 카드를 내 것으로</h2><p>내용을 바꾸는 순간 오른쪽 카드에 바로 반영됩니다.</p></div>
          <button className="reset-button" type="button" onClick={resetEditor}><RotateCcw size={16} /> 처음 상태로</button>
        </div>
        <div className="customizer-layout">
          <div className="editor-panel">
            <div className="selected-summary">
              <span className="selected-icon"><selectedOption.Icon size={21} /></span>
              <div><span>선택한 디자인</span><strong>{selectedOption.title}</strong></div>
              <button type="button" onClick={() => document.querySelector("#gallery")?.scrollIntoView({ behavior: "smooth" })}>변경</button>
            </div>
            <div className="editor-tabs" role="tablist" aria-label="카드 편집 항목">
              <button type="button" role="tab" aria-selected={editorTab === "profile"} className={editorTab === "profile" ? "is-active" : ""} onClick={() => setEditorTab("profile")}><UserRound size={16} /> 기본 정보</button>
              <button type="button" role="tab" aria-selected={editorTab === "style"} className={editorTab === "style" ? "is-active" : ""} onClick={() => setEditorTab("style")}><Palette size={16} /> 스타일</button>
              <button type="button" role="tab" aria-selected={editorTab === "links"} className={editorTab === "links" ? "is-active" : ""} onClick={() => setEditorTab("links")}><QrCode size={16} /> 링크</button>
            </div>
            {editorTab === "profile" && (
              <div className="form-grid">
                <label><span>이름 <b>필수</b></span><input maxLength={20} value={profile.name} onChange={(e) => updateProfile("name", e.target.value)} placeholder="예: 강민준" /></label>
                <label><span>역할</span><input maxLength={28} value={profile.role} onChange={(e) => updateProfile("role", e.target.value)} placeholder="예: ROBOT PROGRAMMER" /></label>
                <label><span>소속</span><input maxLength={28} value={profile.organization} onChange={(e) => updateProfile("organization", e.target.value)} placeholder="예: PLAYWELL 죽전" /></label>
                <label><span>팀명</span><input maxLength={28} value={profile.team} onChange={(e) => updateProfile("team", e.target.value)} placeholder="예: K.F.C. NOVA" /></label>
                <label className="full-field"><span>한 줄 자기소개</span><input maxLength={48} value={profile.intro} onChange={(e) => updateProfile("intro", e.target.value)} placeholder="예: 상상한 로봇을 코드로 움직입니다." /><small>{profile.intro.length}/48</small></label>
              </div>
            )}
            {editorTab === "style" && (
              <div className="style-editor">
                <div className="field-title"><span>대표 색상</span><p>로봇·코딩 카드에 잘 어울리는 색상만 준비했어요.</p></div>
                <div className="color-options">
                  {ACCENTS.map((item) => <button type="button" key={item.id} className={accentId === item.id ? "is-active" : ""} onClick={() => setAccentId(item.id)}><i style={{ background: item.value }} /><span>{item.name}</span>{accentId === item.id && <Check size={16} />}</button>)}
                </div>
                <div className="design-lock"><ShieldCheck size={21} /><div><strong>디자인 안전 조합</strong><p>배경·텍스트 대비와 카드 장식은 선택한 색상에 맞게 자동 조정됩니다.</p></div></div>
              </div>
            )}
            {editorTab === "links" && (
              <div className="form-grid link-form">
                <label className="full-field"><span><AtSign size={15} /> Instagram 링크</span><input value={profile.instagram} onChange={(e) => updateProfile("instagram", e.target.value)} placeholder="https://instagram.com/..." inputMode="url" /></label>
                <label className="full-field"><span><Play size={15} /> YouTube 링크</span><input value={profile.youtube} onChange={(e) => updateProfile("youtube", e.target.value)} placeholder="https://youtube.com/@..." inputMode="url" /></label>
                <label className="full-field"><span><Code2 size={15} /> 포트폴리오 링크</span><input value={profile.portfolio} onChange={(e) => updateProfile("portfolio", e.target.value)} placeholder="https://..." inputMode="url" /><small>포트폴리오 링크가 QR 코드에 우선 연결됩니다.</small></label>
              </div>
            )}
          </div>
          <aside className="live-preview-panel">
            <div className="preview-toolbar">
              <div><i /> LIVE PREVIEW</div>
              <div className="side-switch" role="group" aria-label="카드 면 전환"><button type="button" className={previewSide === "front" ? "is-active" : ""} onClick={() => setPreviewSide("front")}>앞면</button><button type="button" className={previewSide === "back" ? "is-active" : ""} onClick={() => setPreviewSide("back")}>뒷면</button></div>
            </div>
            <div className="preview-canvas">
              <span className="canvas-label">{selectedOption.eyebrow}</span>
              <CardPreview option={selectedOption} profile={profile} accent={accent.value} side={previewSide} />
              <button className="flip-button" type="button" onClick={() => setPreviewSide((side) => side === "front" ? "back" : "front")}><RotateCcw size={16} /> {previewSide === "front" ? "카드 뒷면 보기" : "카드 앞면 보기"}</button>
            </div>
            <button className="generate-button" type="button" onClick={createAndCopyPrompt}><Sparkles size={19} /> Stitch 프롬프트 생성·복사 <ArrowRight size={18} /></button>
            <p className="autosave-note"><Check size={14} /> 이 기기에서 입력 내용이 자동으로 저장됩니다.</p>
          </aside>
        </div>
      </section>

      <section className={`prompt-section ${promptText ? "has-prompt" : ""}`}>
        <div className="prompt-intro" id="prompt" ref={promptRef}><span className="section-kicker">03 · READY FOR STITCH</span><h2>Stitch 제작 프롬프트가 완성됐어요</h2><p>Google Stitch AI에 붙여 넣어 카드 화면과 상호작용을 설계하세요.</p><div className="prompt-checks"><span><Check size={15} /> 기능 요구사항 반영</span><span><Check size={15} /> 학생 입력값 반영</span><span><Check size={15} /> 모바일 화면 규칙 포함</span></div></div>
        <div className="prompt-box">
          <div className="prompt-box-head">
            <div className="prompt-file"><Code2 size={17} /><span>stitch-card-prompt.txt</span></div>
            <div className="prompt-actions">
              <button type="button" onClick={copyPrompt} disabled={!promptText}><Copy size={16} /> {copied ? "복사 완료!" : "다시 복사"}</button>
              <a className="stitch-link" href="https://stitch.withgoogle.com/" target="_blank" rel="noopener noreferrer"><ExternalLink size={15} /> Stitch로 이동</a>
            </div>
          </div>
          <textarea value={promptText} onChange={(e) => setPromptText(e.target.value)} placeholder="위에서 카드를 꾸민 뒤 ‘Stitch 프롬프트 생성·복사’를 눌러주세요." aria-label="생성된 Stitch 제작 프롬프트" />
          {copied && <div className="copy-toast" role="status"><Check size={18} /> Stitch 프롬프트를 클립보드에 복사했어요.</div>}
        </div>
      </section>

      <section className="privacy-note"><ShieldCheck size={24} /><div><strong>안전한 디지털 프로필을 만들어요</strong><p>학교명, 학년·반, 전화번호, 집 주소처럼 학생을 특정할 수 있는 개인정보는 카드에 넣지 않는 것을 권장합니다.</p></div></section>
      <footer><div className="footer-brand"><img src="/playwell-logo.png" alt="PLAYWELL" /><span>CARD STUDIO</span></div><p>나만의 로봇 이야기를 한 장의 카드에.</p><a href="#top">맨 위로 <ArrowLeft size={15} /></a></footer>

      {detailOption && (
        <div className="modal-layer" role="presentation" onMouseDown={(e) => { if (e.currentTarget === e.target) setDetailId(null); }}>
          <section className="detail-modal" role="dialog" aria-modal="true" aria-labelledby="detail-title">
            <button className="modal-close" type="button" onClick={() => setDetailId(null)} aria-label="상세 보기 닫기"><X /></button>
            <div className="modal-preview">
              <div className="modal-preview-head"><span>실제 적용 미리보기</span><div className="side-switch" role="group" aria-label="상세 카드 면 전환"><button type="button" className={modalSide === "front" ? "is-active" : ""} onClick={() => setModalSide("front")}>앞면</button><button type="button" className={modalSide === "back" ? "is-active" : ""} onClick={() => setModalSide("back")}>뒷면</button></div></div>
              <div className="modal-card-stage"><CardPreview option={detailOption} profile={INITIAL_PROFILE} accent={accent.value} side={modalSide} /><button type="button" onClick={() => setModalSide((side) => side === "front" ? "back" : "front")}><RotateCcw size={15} /> {modalSide === "front" ? "카드 뒷면 보기" : "카드 앞면 보기"}</button></div>
            </div>
            <div className="modal-details">
              <span className="modal-icon"><detailOption.Icon /></span><span className="section-kicker">{detailOption.eyebrow}</span><h2 id="detail-title">{detailOption.title}</h2><p className="modal-description">{detailOption.description}</p>
              <div className="for-label"><span>추천 대상</span><strong>{detailOption.audience}</strong></div>
              <ul>{detailOption.features.map((feature) => <li key={feature}><Check size={16} /> {feature}</li>)}</ul>
              <button className="primary-button modal-select" type="button" onClick={() => chooseDesign(detailOption.id)}>이 디자인 선택하기 <ArrowRight size={18} /></button><small>선택 후에도 다른 디자인으로 언제든 변경할 수 있어요.</small>
            </div>
          </section>
        </div>
      )}
    </main>
  );
}
