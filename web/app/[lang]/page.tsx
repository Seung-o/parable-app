import { notFound } from "next/navigation";

import Demo from "@/components/Demo";
import LangSwitch from "@/components/LangSwitch";
import Reveal from "@/components/Reveal";
import { dictionaries, hasLocale } from "@/lib/i18n";
import { CHECKSUMS_URL, LATEST_RELEASE_URL, RELEASES_URL, getLatestRelease } from "@/lib/release";

export const revalidate = 600;

const PARA_KEYS = ["projects", "areas", "resources", "archives"] as const;
const PARA_LABELS = ["Projects", "Areas", "Resources", "Archives"] as const;

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = dictionaries[lang];
  const other = lang === "ko" ? "en" : "ko";

  const release = await getLatestRelease();
  const version = release?.version;
  const notesUrl = release?.notesUrl ?? LATEST_RELEASE_URL;
  const v = (i: number) => ({ "--i": i }) as React.CSSProperties;

  return (
    <>
      <nav className="nav">
        <a href="#top" className="brand">
          <img src="/icon.png" alt="" width={26} height={26} />
          Parable
        </a>
        <div className="nav-links">
          <a href="#how">{t.nav.how}</a>
          <a href="#features">{t.nav.features}</a>
          <a href={RELEASES_URL}>{t.nav.releases}</a>
        </div>
        <LangSwitch to={other} label={t.switchLang.label} className="lang-switch" />
        <a href="/download" className="btn btn-primary btn-nav">
          <IconDownload /> {t.nav.download}
        </a>
      </nav>

      <header className="hero" id="top">
        <div className="hero-glow" aria-hidden="true" />
        <a className="announce enter" style={v(0)} href={notesUrl}>
          <span className="announce-tag">{version ? `v${version}` : "New"}</span>
          {t.hero.announce}
          <span className="announce-arrow">→</span>
        </a>
        <h1 className="hero-title">
          {t.hero.titleLines.map((line, i) => (
            <span key={line} className="enter" style={v(i + 1)}>
              {line}
            </span>
          ))}
        </h1>
        <p className="lede enter" style={v(3)}>
          {t.hero.lede[0]}
          <br className="br-wide" /> {t.hero.lede[1]}
        </p>
        <div className="cta-row enter" style={v(4)}>
          <a href="/download" className="btn btn-primary btn-lg">
            <IconApple /> {t.hero.download}
          </a>
          <a href={RELEASES_URL} className="btn btn-ghost btn-lg">
            <IconGitHub /> {t.hero.releases}
          </a>
        </div>
        <p className="fine enter" style={v(5)}>
          <span className="chip-si">{t.hero.siliconOnly}</span> <span className="nw">{t.hero.macos}</span> ·{" "}
          <span className="nw">{t.hero.notarized}</span>
          {version && <> · v{version}</>}
        </p>
      </header>

      <section className="stage" id="how" aria-label={t.nav.how}>
        <div className="stage-inner enter" style={v(6)}>
          <Demo t={t.demo} />
        </div>
      </section>

      <section className="features" id="features">
        <Reveal className="section-head">
          <p className="eyebrow">{t.section.eyebrow}</p>
          <h2>
            {t.section.titleLines[0]}
            <br />
            {t.section.titleLines[1]}
          </h2>
        </Reveal>

        <div className="feature-grid">
          <Reveal className="feature" delay={0}>
            <div className="feature-art art-capture">
              <div className="art-input">
                <span className="art-mention">{t.features.capture.mention}</span> {t.features.capture.input}
                <span className="caret" />
              </div>
              <div className="art-files">
                <span>
                  <IconFile /> {t.features.capture.files[0]}
                </span>
                <span>
                  <IconImage /> {t.features.capture.files[1]}
                </span>
              </div>
            </div>
            <h3>{t.features.capture.title}</h3>
            <p>
              {t.features.capture.body[0]}
              <code>@</code>
              {t.features.capture.body[1]}
            </p>
          </Reveal>

          <Reveal className="feature" delay={120}>
            <div className="feature-art art-para">
              {PARA_KEYS.map((k, i) => (
                <div key={k} className={`para-row para-${k}`} style={{ "--r": i } as React.CSSProperties}>
                  <span className="para-dot" />
                  <b>{PARA_LABELS[i]}</b>
                  <span>{t.features.para.rows[i]}</span>
                </div>
              ))}
            </div>
            <h3>{t.features.para.title}</h3>
            <p>{t.features.para.body}</p>
          </Reveal>

          <Reveal className="feature" delay={240}>
            <div className="feature-art art-git">
              <div className="tree">
                <div>
                  <IconFolder /> 1-Projects/
                </div>
                <div className="in1">
                  <IconFolder /> landing-renewal/
                </div>
                <div className="in2 new">
                  <IconFile /> 2026-12-11-kickoff.md
                </div>
                <div>
                  <IconFolder /> 2-Areas/
                </div>
                <div>
                  <IconFolder /> 3-Resources/
                </div>
                <div>
                  <IconFolder /> 4-Archives/
                </div>
              </div>
              <div className="commit-line">
                <span className="dot" /> <code>3f9c2a1</code> notes: add kickoff
              </div>
            </div>
            <h3>{t.features.git.title}</h3>
            <p>{t.features.git.body}</p>
          </Reveal>
        </div>

        <Reveal className="keys" delay={100}>
          <span>
            <kbd>⌘</kbd>
            <kbd>P</kbd> {t.features.keys.search}
          </span>
          <span>
            <kbd>⌘</kbd>
            <kbd>F</kbd> {t.features.keys.find}
          </span>
          {t.features.keys.more.map((k) => (
            <span key={k}>{k}</span>
          ))}
        </Reveal>
      </section>

      <section className="trust">
        <Reveal className="trust-grid">
          <div>
            <h4>{t.trust.notarized.title}</h4>
            <p>{t.trust.notarized.body}</p>
          </div>
          <div>
            <h4>{t.trust.updates.title}</h4>
            <p>{t.trust.updates.body}</p>
          </div>
          <div>
            <h4>{t.trust.verify.title}</h4>
            <p>
              {t.trust.verify.body[0]}
              <a href={CHECKSUMS_URL}>SHA256SUMS</a>
              {t.trust.verify.body[1]}
            </p>
          </div>
          <div>
            <h4>{t.trust.needs.title}</h4>
            <p>{t.trust.needs.body}</p>
          </div>
        </Reveal>
      </section>

      <section className="final">
        <div className="final-glow" aria-hidden="true" />
        <Reveal>
          <img className="final-icon" src="/icon.png" alt="" width={88} height={88} />
          <h2>
            {t.final.titleLines[0]}
            <br />
            {t.final.titleLines[1]}
          </h2>
          <a href="/download" className="btn btn-primary btn-lg">
            <IconApple /> {t.hero.download}
          </a>
          <p className="fine">
            {t.hero.siliconOnly} · {t.hero.macos}
          </p>
        </Reveal>
      </section>

      <footer className="footer">
        <div className="brand">
          <img src="/icon.png" alt="" width={20} height={20} />
          Parable
        </div>
        <div className="footer-links">
          <a href={notesUrl}>{t.footer.notes}</a>
          <a href={CHECKSUMS_URL}>SHA256SUMS</a>
          <a href="https://github.com/Seung-o/parable-app">GitHub</a>
          <LangSwitch to={other} label={t.switchLang.label} className="lang-switch" />
        </div>
        <p>© 2026 Parable</p>
      </footer>
    </>
  );
}

const line = {
  width: 13,
  height: 13,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
  className: "ico",
};
function IconFolder() {
  return (
    <svg {...line}>
      <path d="M3 6.5A1.5 1.5 0 0 1 4.5 5h4l2 2.5h9A1.5 1.5 0 0 1 21 9v9.5a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18.5z" />
    </svg>
  );
}
function IconFile() {
  return (
    <svg {...line}>
      <path d="M14 3H6.5A1.5 1.5 0 0 0 5 4.5v15A1.5 1.5 0 0 0 6.5 21h11a1.5 1.5 0 0 0 1.5-1.5V8z" />
      <path d="M14 3v5h5" />
    </svg>
  );
}
function IconImage() {
  return (
    <svg {...line}>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <circle cx="9" cy="10" r="1.6" />
      <path d="m21 16-5-5-9 9" />
    </svg>
  );
}
function IconDownload() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 4v11m0 0-4.5-4.5M12 15l4.5-4.5M5 20h14" />
    </svg>
  );
}
function IconApple() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M16.37 12.6c-.02-2.3 1.88-3.4 1.97-3.46-1.07-1.57-2.74-1.78-3.33-1.8-1.42-.15-2.77.83-3.49.83-.72 0-1.83-.81-3.01-.79-1.55.02-2.98.9-3.78 2.29-1.61 2.8-.41 6.94 1.16 9.21.77 1.11 1.68 2.36 2.88 2.31 1.16-.05 1.59-.75 2.99-.75 1.39 0 1.79.75 3.01.72 1.24-.02 2.03-1.13 2.79-2.25.88-1.29 1.24-2.54 1.26-2.6-.03-.01-2.42-.93-2.45-3.71zM14.08 5.85c.64-.77 1.07-1.85.95-2.92-.92.04-2.03.61-2.69 1.38-.59.68-1.11 1.78-.97 2.83 1.03.08 2.07-.52 2.71-1.29z" />
    </svg>
  );
}
function IconGitHub() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.48 2 2 6.58 2 12.22c0 4.51 2.87 8.34 6.84 9.69.5.09.68-.22.68-.49l-.01-1.9c-2.78.62-3.37-1.21-3.37-1.21-.46-1.18-1.11-1.49-1.11-1.49-.91-.63.07-.62.07-.62 1 .07 1.53 1.06 1.53 1.06.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.37-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.04 1.03-2.76-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05A9.3 9.3 0 0 1 12 6.84c.85 0 1.71.12 2.51.34 1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.64 1.03 2.76 0 3.94-2.34 4.81-4.57 5.06.36.32.68.94.68 1.9l-.01 2.81c0 .27.18.59.69.49A10.23 10.23 0 0 0 22 12.22C22 6.58 17.52 2 12 2z" />
    </svg>
  );
}
