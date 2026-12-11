"use client";

import { useEffect, useMemo, useRef, useState } from "react";

import type { Dictionary } from "@/lib/i18n";

/*
 * A scripted, looping replay of one capture in the app: type a messy note → AI asks one
 * short question → refined Markdown proposal → committed to GitHub. Everything derives from
 * a single clock `t` (ms), so the tabs can jump to any phase.
 */

function timeline(inputLength: number) {
  const typeStart = 500;
  // Long (English) inputs type a little faster so every language spends ~2s typing.
  const perChar = Math.min(42, 2600 / inputLength);
  const send = typeStart + inputLength * perChar + 450;
  const ask = send + 1700;
  const pick = ask + 1900;
  const propose = pick + 650;
  const save = propose + 3300;
  const commit = save + 450;
  const end = commit + 3600;
  return { typeStart, perChar, send, ask, pick, propose, save, commit, end, still: commit + 1400 };
}

const TICK = 40;

type Tree = { key: "projects" | "areas" | "resources"; count: number; items: { name: string; count: number }[] };
const TREE: Tree[] = [
  {
    key: "projects",
    count: 30,
    items: [
      { name: "landing-renewal", count: 9 },
      { name: "site-renewal", count: 9 },
      { name: "book-draft", count: 7 },
    ],
  },
  {
    key: "areas",
    count: 57,
    items: [
      { name: "health", count: 8 },
      { name: "finance", count: 7 },
      { name: "career", count: 7 },
    ],
  },
  {
    key: "resources",
    count: 295,
    items: [
      { name: "rust", count: 217 },
      { name: "security", count: 8 },
    ],
  },
];

const PARA = [
  { key: "projects", label: "Projects" },
  { key: "areas", label: "Areas" },
  { key: "resources", label: "Resources" },
  { key: "archives", label: "Archives" },
] as const;

export default function Demo({ t: copy }: { t: Dictionary["demo"] }) {
  const INPUT = copy.input;
  const T = useMemo(() => timeline(INPUT.length), [INPUT.length]);
  const TABS = copy.tabs.map((tab, i) => ({
    ...tab,
    from: [0, T.send, T.propose, T.commit][i] ?? 0,
    to: [T.send, T.propose, T.commit, T.end][i] ?? T.end,
  }));
  const STILL_FRAME = T.still;
  const [t, setT] = useState(0);
  const [visible, setVisible] = useState(false);
  const [reduced, setReduced] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => {
      setReduced(mq.matches);
      if (mq.matches) setT(STILL_FRAME);
    };
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, [STILL_FRAME]);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(!!e?.isIntersecting), { threshold: 0.5 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!visible || reduced) return;
    const id = window.setInterval(() => setT((v) => (v + TICK >= T.end ? 0 : v + TICK)), TICK);
    return () => window.clearInterval(id);
  }, [visible, reduced, T.end]);

  const typed = t < T.typeStart ? 0 : Math.min(INPUT.length, Math.floor((t - T.typeStart) / T.perChar));
  const sent = t >= T.send;
  const thinking = sent && t < T.ask;
  const asking = t >= T.ask;
  const picked = t >= T.pick;
  const proposing = t >= T.propose;
  const saving = t >= T.save && t < T.commit;
  const committed = t >= T.commit;
  const phase = committed ? "commit" : proposing ? "propose" : sent ? "think" : "type";

  return (
    <div className="demo" ref={root} data-phase={phase}>
      <div className="demo-tabs" role="tablist" aria-label={copy.tabsLabel}>
        {TABS.map((tab, i) => {
          const active = t >= tab.from && t < tab.to;
          const done = t >= tab.to;
          const progress = active ? (t - tab.from) / (tab.to - tab.from) : done ? 1 : 0;
          return (
            <button
              key={tab.label}
              role="tab"
              aria-selected={active}
              className={`demo-tab${active ? " is-active" : ""}${done ? " is-done" : ""}`}
              onClick={() => setT(i === 0 ? 0 : tab.from + 1)}
            >
              <span className="demo-tab-num">{i + 1}</span>
              <span className="demo-tab-label">{tab.label}</span>
              <span className="demo-tab-hint">{tab.hint}</span>
              <span className="demo-tab-bar" style={{ transform: `scaleX(${progress})` }} />
            </button>
          );
        })}
      </div>

      <div className="beam-zone">
      <svg className="beams" viewBox="0 0 1000 150" preserveAspectRatio="none" aria-hidden="true">
        {PARA.map((p, i) => {
          const x = 125 + i * 250;
          const d = `M ${x} 0 C ${x} 90, 500 60, 500 150`;
          return (
            <g key={p.key} className={`beam beam-${p.key}`}>
              <path d={d} className="beam-track" />
              <path d={d} className="beam-flow" pathLength={100} />
            </g>
          );
        })}
      </svg>
      <div className="para-nodes" aria-hidden="true">
        {PARA.map((p) => (
          <div key={p.key} className={`para-node para-${p.key}`}>
            <span className="para-dot" />
            {p.label}
          </div>
        ))}
      </div>
      </div>

      <div className="window" aria-label={copy.windowLabel}>
        <aside className="win-side">
          <div className="win-lights">
            <i />
            <i />
            <i />
          </div>
          <div className="win-brand">Parable</div>
          <nav className="win-nav">
            <div className="win-nav-item is-active">
              <IconHome /> {copy.nav.home}
            </div>
            <div className="win-nav-item">
              <IconGraph /> {copy.nav.graph}
            </div>
            <div className="win-nav-item">
              <IconCal /> {copy.nav.calendar}
            </div>
          </nav>
          {TREE.map((g) => (
            <div className="win-group" key={g.key}>
              <div className="win-group-head">
                <span>
                  <IconChevron /> {copy.groups[g.key]}
                </span>
                <span className="num">{g.key === "projects" && committed ? g.count + 1 : g.count}</span>
              </div>
              {g.items.map((it) => {
                const hit = it.name === "landing-renewal" && committed;
                return (
                  <div className={`win-leaf${hit ? " is-hit" : ""}`} key={it.name}>
                    <span>{it.name}</span>
                    <span className="num">{hit ? it.count + 1 : it.count}</span>
                  </div>
                );
              })}
            </div>
          ))}
        </aside>

        <main className="win-main">
          <div className="win-head">{copy.head}</div>

          <div className="thread">
            {sent && (
              <div className="msg msg-user" key="u">
                {INPUT}
              </div>
            )}

            {thinking && (
              <div className="msg msg-ai thinking" key="think">
                <span className="spinner" />
                <span>{copy.thinking}</span>
              </div>
            )}

            {asking && !proposing && (
              <div className="msg msg-ai ask" key="ask">
                <p>
                  {copy.question} <span className="muted">{copy.questionHint}</span>
                </p>
                <div className="chips">
                  <span className={`chip${picked ? " is-picked" : ""}`}>
                    landing-renewal <em>{copy.suggested}</em>
                  </span>
                  <span className={`chip${picked ? " is-faded" : ""}`}>site-renewal</span>
                  <span className={`chip${picked ? " is-faded" : ""}`}>{copy.newProject}</span>
                  <span className={`chip ghost${picked ? " is-faded" : ""}`}>{copy.freeText}</span>
                </div>
              </div>
            )}

            {proposing && (
              <div className={`card${committed ? " is-committed" : ""}`} key="card">
                <div className="card-meta">
                  <span>{copy.cardMeta}</span>
                  <span>{copy.cardTime}</span>
                </div>
                <div className="card-crumbs">
                  <span className="crumb-para">Projects</span>
                  <span className="crumb-sep">›</span>
                  <span>landing-renewal</span>
                  <span className="tag">meeting</span>
                </div>
                <h4 className="card-title">{copy.cardTitle}</h4>
                <code className="card-path">1-Projects/landing-renewal/2026-12-11-kickoff.md</code>
                <div className="card-body">
                  <div className="md-h">{copy.decisions}</div>
                  <ul>
                    <li>{copy.decision}</li>
                  </ul>
                  <div className="md-h">{copy.todos}</div>
                  <ul className="todo">
                    <li>
                      <span className="box" /> {copy.todo} <b>{copy.assignee}</b> <span className="due">{copy.due}</span>
                    </li>
                  </ul>
                </div>
                {committed ? (
                  <div className="card-done">
                    <IconCheck />
                    <span>{copy.committed}</span>
                    <code>3f9c2a1</code>
                    <span className="card-done-hint">notes: add 2026-12-11-kickoff</span>
                  </div>
                ) : (
                  <div className="card-actions">
                    <span className={`btn-sm primary${saving ? " is-pressed" : ""}`}>{copy.save}</span>
                    <span className="btn-sm">{copy.move}</span>
                    <span className="btn-sm">{copy.edit}</span>
                    <span className="btn-sm bare">{copy.cancel}</span>
                    <span className="card-hint">{copy.saveHint}</span>
                  </div>
                )}
              </div>
            )}
          </div>

          <div className={`composer${!sent && typed > 0 ? " is-focused" : ""}`}>
            <div className="composer-input">
              {!sent && typed > 0 ? (
                <>
                  {INPUT.slice(0, typed)}
                  <span className="caret" />
                </>
              ) : (
                <span className="placeholder">{copy.placeholder}</span>
              )}
            </div>
            <div className="composer-bar">
              <span className="pill-sm">
                <svg {...svg} width={12} height={12}>
                  <path d="m20 11.5-8.2 8.2a5 5 0 0 1-7.1-7.1l8.5-8.5a3.3 3.3 0 0 1 4.7 4.7l-8.5 8.5a1.7 1.7 0 0 1-2.4-2.4l7.8-7.8" />
                </svg>
              </span>
              <span className="pill-sm">{copy.location}</span>
              <span className="pill-sm">Claude Code</span>
              <span className="composer-hint">{copy.sendHint}</span>
              <span className={`send${typed === INPUT.length && !sent ? " is-ready" : ""}`}>{copy.send}</span>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

const svg = {
  width: 15,
  height: 15,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};
function IconHome() {
  return (
    <svg {...svg}>
      <path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" />
    </svg>
  );
}
function IconGraph() {
  return (
    <svg {...svg}>
      <circle cx="12" cy="5" r="2.5" />
      <circle cx="5" cy="19" r="2.5" />
      <circle cx="19" cy="19" r="2.5" />
      <path d="M12 7.5v4M12 11.5 6.5 17M12 11.5l5.5 5.5" />
    </svg>
  );
}
function IconCal() {
  return (
    <svg {...svg}>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M3 10h18M8 3v4M16 3v4" />
    </svg>
  );
}
function IconChevron() {
  return (
    <svg {...svg} width={11} height={11}>
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}
function IconCheck() {
  return (
    <svg {...svg} width={14} height={14} strokeWidth={2.4}>
      <path d="m5 12 5 5 9-10" />
    </svg>
  );
}
