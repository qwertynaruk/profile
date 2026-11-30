<script>
  import { onMount } from 'svelte';
  import { reveal } from './lib/reveal.js';
  import { initAnalytics, trackEvent } from './lib/analytics.js';
  import { lang, setLang, t } from './lib/lang.svelte.js';
  import {
    profile,
    about,
    stats,
    interests,
    experience,
    projects,
    skills,
    education,
    certificates,
    ui
  } from './lib/data.js';

  const ids = [
    'about',
    'experience',
    'projects',
    'skills',
    'education',
    ...(certificates.length ? ['certificates'] : []),
    'contact'
  ];

  const featuredProjects = projects.filter((project) => project.featured);
  const archivedProjects = projects.filter((project) => !project.featured);

  let active = $state('about');
  let glow = $state({ x: 300, y: 200 });

  function onMove(e) {
    glow = { x: e.clientX, y: e.clientY };
  }

  onMount(() => {
    initAnalytics();
    document.documentElement.lang = lang.current;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) active = e.target.id;
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );
    ids.forEach((id) => io.observe(document.getElementById(id)));
    return () => io.disconnect();
  });
</script>

<svelte:window onpointermove={onMove} />

<div
  class="glow"
  aria-hidden="true"
  style="background: radial-gradient(540px circle at {glow.x}px {glow.y}px, rgba(167,139,250,0.075), transparent 72%)"
></div>

<a class="skip" href="#about">{t(ui.skip)}</a>

<div class="mobile-bar">
  <a class="mobile-name" href="#about">SK<span>.</span></a>
  <nav aria-label="Mobile navigation">
    {#each ids as id}
      <a href="#{id}" class:active={active === id}>{t(ui.nav[id])}</a>
    {/each}
  </nav>
  <div class="lang mobile-lang" role="group" aria-label="Language">
    <button class:on={lang.current === 'en'} onclick={() => setLang('en')}>EN</button>
    <button class:on={lang.current === 'th'} onclick={() => setLang('th')}>TH</button>
  </div>
</div>

<div class="layout">
  <header class="side">
    <div class="side-top">
      <img class="avatar" src={profile.photo} alt={t(profile.name)} width="88" height="88" />
      <h1>{t(profile.name)}</h1>
      <p class="role">{t(profile.role)}</p>
      <p class="tagline">{t(profile.tagline)}</p>
      <p class="availability"><span></span>{t(profile.availability)}</p>
      <a class="side-cv" href={profile.cv} download onclick={() => trackEvent('resume_download', { location: 'sidebar' })}>{t(ui.downloadCv)} ↓</a>

      <nav aria-label="Main">
        <ul>
          {#each ids as id}
            <li>
              <a href="#{id}" class:active={active === id}>
                <span class="bar"></span>{t(ui.nav[id])}
              </a>
            </li>
          {/each}
        </ul>
      </nav>
    </div>

    <div class="side-bottom">
      <ul class="socials">
        {#each profile.links as l}
          <li><a href={l.href} target="_blank" rel="noreferrer" onclick={() => trackEvent('outbound_click', { destination: l.label })}>{l.label} ↗</a></li>
        {/each}
      </ul>
      <div class="lang" role="group" aria-label="Language">
        <button class:on={lang.current === 'en'} onclick={() => setLang('en')}>EN</button>
        <button class:on={lang.current === 'th'} onclick={() => setLang('th')}>TH</button>
      </div>
    </div>
  </header>

  <main>
    <section id="about" class="intro">
      <h2 class="label">{t(ui.nav.about)}</h2>
      <p class="section-eyebrow" use:reveal>{t(about.eyebrow)}</p>
      <h3 class="hero" use:reveal={40}>{t(about.headline)}</h3>
      <div class="prose">
        {#each about[lang.current] as p, i}
          <p use:reveal={i * 80}>{p}</p>
        {/each}
      </div>

      <dl class="stats" use:reveal>
        {#each stats as s}
          <div>
            <dt>{t(s.label)}</dt>
            <dd>{t(s.value)}</dd>
          </div>
        {/each}
      </dl>

      <p class="interests" use:reveal>
        <span class="k">{t(ui.interests)}</span>
        {interests.map((i) => t(i)).join('  /  ')}
      </p>
    </section>

    <section id="experience">
      <h2 class="label">{t(ui.nav.experience)}</h2>
      <ol class="rows">
        {#each experience as job}
          <li class="row" use:reveal>
            <p class="period">{t(job.period)}</p>
            <div>
              <h3>{job.title} <span class="at">· {job.company}</span></h3>
              <ul class="points">
                {#each job.points[lang.current] as pt}
                  <li>{pt}</li>
                {/each}
              </ul>
              <ul class="tags">
                {#each job.tags as tag}
                  <li>{tag}</li>
                {/each}
              </ul>
            </div>
          </li>
        {/each}
      </ol>
    </section>

    <section id="projects">
      <h2 class="label">{t(ui.nav.projects)}</h2>
      <p class="section-kicker">{t(ui.featured)}</p>
      <ol class="featured-projects">
        {#each featuredProjects as p}
          <li class:first={p === featuredProjects[0]} class="project" use:reveal>
            <div class="shot">
              <img src={p.thumb} alt="{p.name} project preview" loading="lazy" decoding="async" />
            </div>
            <div class="project-copy">
              <h3>{p.name}</h3>
              <p class="meta">{t(p.type)}</p>
              <p class="project-summary">{t(p.summary)}</p>
              <p class="stack">{p.stack}</p>
              <p class="plinks">
                {#each p.links as l}
                  <a href={l.href} target="_blank" rel="noreferrer" onclick={() => trackEvent('project_open', { project: p.name, destination: l.label })}>{l.label} ↗</a>
                {/each}
              </p>
            </div>
          </li>
        {/each}
      </ol>

      <p class="section-kicker archive-title">{t(ui.archive)}</p>
      <ol class="project-archive">
        {#each archivedProjects as p}
          <li use:reveal>
            <div>
              <h3>{p.name}</h3>
              <p>{t(p.type)}</p>
            </div>
            <p class="archive-stack">{p.stack}</p>
            <p class="plinks">
              {#each p.links as l}
                <a href={l.href} target="_blank" rel="noreferrer" aria-label="{p.name} — {l.label}" onclick={() => trackEvent('project_open', { project: p.name, destination: l.label })}>{l.label} ↗</a>
              {/each}
            </p>
          </li>
        {/each}
      </ol>
    </section>

    <section id="skills">
      <h2 class="label">{t(ui.nav.skills)}</h2>
      <dl class="skills">
        {#each skills as g}
          <div class="row" use:reveal>
            <dt>{g.group}</dt>
            <dd>{g.items.join('  /  ')}</dd>
          </div>
        {/each}
      </dl>
    </section>

    <section id="education">
      <h2 class="label">{t(ui.nav.education)}</h2>
      <ol class="rows">
        {#each education as e}
          <li class="row" use:reveal>
            <p class="period">{e.period}</p>
            <div>
              <h3>{t(e.title)}</h3>
              <p class="summary">{t(e.place)}</p>
            </div>
          </li>
        {/each}
      </ol>
    </section>

    {#if certificates.length}
      <section id="certificates">
        <h2 class="label">{t(ui.nav.certificates)}</h2>
        <ol class="rows">
          {#each certificates as c}
            <li class="row" use:reveal>
              <p class="period">{c.year}</p>
              <div>
                <h3>{t(c.title)}</h3>
                <p class="summary">{c.issuer}</p>
                {#if c.url}
                  <p class="plinks">
                    <a href={c.url} target="_blank" rel="noreferrer">{t(ui.view)} ↗</a>
                  </p>
                {/if}
              </div>
            </li>
          {/each}
        </ol>
      </section>
    {/if}

    <section id="contact">
      <h2 class="label">{t(ui.nav.contact)}</h2>
      <p class="contact-status"><span></span>{t(profile.availability)}</p>
      <p class="contact-lead" use:reveal>{t(ui.contactLead)}</p>
      <div class="contact-actions" use:reveal={80}>
        <a class="primary-action" href={profile.phone.href} onclick={() => trackEvent('contact_click', { method: 'phone' })}>{t(ui.call)} · {profile.phone.display}</a>
        <a class="secondary-action" href={profile.cv} download onclick={() => trackEvent('resume_download', { location: 'contact' })}>{t(ui.downloadCv)} ↓</a>
      </div>
      <ul class="contact-socials">
        {#each profile.links as l}
          <li><a href={l.href} target="_blank" rel="noreferrer" onclick={() => trackEvent('outbound_click', { destination: l.label })}>{l.label} ↗</a></li>
        {/each}
      </ul>
      <p class="loc">{t(profile.location)}</p>
    </section>

    <footer>
      <p>© {new Date().getFullYear()} {t(profile.name)}</p>
    </footer>
  </main>
</div>

<style>
  .skip {
    position: absolute;
    left: -999px;
    top: 0;
    background: var(--ink);
    color: var(--bg);
    padding: 0.5rem 1rem;
    z-index: 10;
  }
  .skip:focus {
    left: 0;
  }

  .glow {
    position: fixed;
    inset: 0;
    pointer-events: none;
    z-index: 0;
  }

  .mobile-bar {
    display: none;
  }

  .layout {
    position: relative;
    z-index: 1;
    max-width: 1180px;
    margin: 0 auto;
    padding: 0 clamp(1.25rem, 5vw, 3rem);
    display: grid;
    grid-template-columns: minmax(280px, 4fr) 7fr;
    gap: clamp(2rem, 6vw, 6rem);
  }

  /* ---------- sidebar ---------- */
  .side {
    position: sticky;
    top: 0;
    height: 100vh;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    padding: clamp(2.5rem, 7vh, 5rem) 0 2.5rem;
  }

  .avatar {
    display: block;
    width: 88px;
    height: 88px;
    border-radius: 50%;
    object-fit: cover;
    object-position: 50% 32%;
    border: 1px solid rgba(167, 139, 250, 0.38);
    box-shadow: 0 0 0 5px rgba(167, 139, 250, 0.07), 0 16px 38px rgba(0, 0, 0, 0.24);
    margin-bottom: 1.5rem;
  }

  h1 {
    font-family: var(--font-display);
    font-weight: 400;
    font-size: clamp(2.2rem, 3.8vw, 3.2rem);
    line-height: 1.1;
    letter-spacing: -0.02em;
  }

  .role {
    margin-top: 0.75rem;
    font-family: var(--font-display);
    font-style: italic;
    font-size: 1.25rem;
    color: var(--muted);
  }

  .tagline {
    margin-top: 1rem;
    max-width: 22rem;
    color: var(--muted);
    font-size: 0.95rem;
  }

  .availability,
  .contact-status {
    display: flex;
    align-items: center;
    gap: 0.55rem;
    margin-top: 1.1rem;
    font-family: var(--font-mono);
    font-size: 0.72rem;
    color: var(--muted);
  }
  .availability span,
  .contact-status span {
    width: 0.5rem;
    height: 0.5rem;
    border-radius: 50%;
    background: #5bdb85;
    box-shadow: 0 0 0 4px rgba(91, 219, 133, 0.1);
  }

  .side-cv {
    display: inline-block;
    margin-top: 1rem;
    font-family: var(--font-mono);
    font-size: 0.76rem;
    color: var(--accent);
  }

  .side nav {
    margin-top: clamp(1.5rem, 4vh, 3rem);
  }

  .side nav a {
    display: flex;
    align-items: center;
    gap: 0.9rem;
    padding: 0.28rem 0;
    font-family: var(--font-mono);
    font-size: 0.76rem;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: var(--muted);
    transition: color 0.25s;
  }

  .bar {
    display: block;
    height: 1px;
    width: 1.5rem;
    background: currentColor;
    transition: width 0.3s ease, background 0.3s;
  }

  .side nav a:hover,
  .side nav a.active {
    color: var(--ink);
  }

  .side nav a.active .bar {
    width: 3.5rem;
    background: var(--accent);
  }

  .side-bottom {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
  }

  .socials {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem 1rem;
    font-family: var(--font-mono);
    font-size: 0.78rem;
  }

  .socials a,
  .plinks a,
  .contact-socials a {
    color: var(--muted);
    border-bottom: 1px solid transparent;
    transition: color 0.2s, border-color 0.2s;
  }
  .socials a:hover,
  .plinks a:hover,
  .contact-socials a:hover {
    color: var(--accent);
    border-color: currentColor;
  }

  .lang {
    display: flex;
    border: 1px solid var(--line);
    border-radius: 999px;
    padding: 2px;
  }
  .lang button {
    font: inherit;
    font-family: var(--font-mono);
    font-size: 0.72rem;
    background: none;
    border: 0;
    color: var(--muted);
    padding: 0.2rem 0.65rem;
    border-radius: 999px;
    cursor: pointer;
    transition: background 0.2s, color 0.2s;
  }
  .lang button.on {
    background: var(--accent-soft);
    color: var(--accent);
  }

  /* ---------- content ---------- */
  main {
    padding: clamp(3rem, 9vh, 6rem) 0 4rem;
  }

  section {
    padding-bottom: clamp(4rem, 10vh, 7rem);
    scroll-margin-top: 2rem;
  }

  .label {
    font-family: var(--font-mono);
    font-weight: 500;
    font-size: 0.75rem;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: var(--accent-bright);
    margin-bottom: 2.25rem;
    display: flex;
    align-items: center;
    gap: 1rem;
  }
  .label::after {
    content: '';
    flex: 1;
    height: 1px;
    background: var(--line);
  }

  .section-eyebrow,
  .section-kicker {
    font-family: var(--font-mono);
    font-size: 0.72rem;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: var(--accent);
  }

  .hero {
    max-width: 42rem;
    margin: 0.85rem 0 2rem;
    font-size: clamp(2.15rem, 5vw, 4rem);
    font-weight: 400;
    line-height: 1.08;
    letter-spacing: -0.035em;
    text-wrap: balance;
  }

  .prose {
    padding-left: clamp(0rem, 5vw, 3rem);
    border-left: 1px solid var(--line);
  }

  .prose p {
    font-size: 1.1rem;
    max-width: 38rem;
  }
  .prose p + p {
    margin-top: 1.25rem;
  }

  .stats {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 1.5rem;
    margin-top: 2.5rem;
    padding: 1.5rem 0;
    border-top: 1px solid var(--line);
    border-bottom: 1px solid var(--line);
  }
  .stats dt {
    font-family: var(--font-mono);
    font-size: 0.72rem;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--muted);
  }
  .stats dd {
    margin-top: 0.25rem;
    font-family: var(--font-display);
    font-size: 1.35rem;
    color: var(--accent);
  }

  .interests {
    margin-top: 1.5rem;
    color: var(--muted);
    font-size: 0.95rem;
  }
  .interests .k {
    font-family: var(--font-mono);
    font-size: 0.72rem;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--accent);
    margin-right: 1rem;
  }

  /* rows: period + body */
  .rows {
    list-style: none;
  }

  .row {
    display: grid;
    grid-template-columns: 8.5rem 1fr;
    gap: 1.5rem;
    padding: 1.5rem 1rem;
    margin: 0 -1rem;
    border-top: 1px solid var(--line);
    border-radius: 6px;
    transition: background 0.25s;
  }
  .row:hover {
    background: linear-gradient(90deg, rgba(167, 139, 250, 0.075), rgba(167, 139, 250, 0.018));
  }
  .rows .row:last-child,
  .skills .row:last-child {
    border-bottom: 1px solid var(--line);
  }

  .period {
    font-family: var(--font-mono);
    font-size: 0.76rem;
    letter-spacing: 0.04em;
    color: var(--muted);
    padding-top: 0.45rem;
  }

  h3 {
    font-family: var(--font-display);
    font-weight: 500;
    font-size: 1.25rem;
    line-height: 1.35;
  }
  .at {
    color: var(--accent);
    font-weight: 400;
  }

  .summary {
    margin-top: 0.4rem;
    color: var(--muted);
  }

  .points {
    margin-top: 0.9rem;
  }
  .points li {
    position: relative;
    padding-left: 1.4rem;
    font-size: 0.95rem;
  }
  .points li + li {
    margin-top: 0.3rem;
  }
  .points li::before {
    content: '';
    position: absolute;
    left: 0;
    top: 0.85em;
    width: 0.7rem;
    height: 1px;
    background: var(--accent);
  }

  .tags {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
    margin-top: 1.1rem;
  }
  .tags li {
    font-family: var(--font-mono);
    font-size: 0.72rem;
    padding: 0.2rem 0.65rem;
    border-radius: 999px;
    background: var(--accent-soft);
    color: var(--accent);
  }

  /* projects */
  .featured-projects {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 2.5rem 1.5rem;
    margin-top: 1.25rem;
  }

  .project.first {
    grid-column: 1 / -1;
    display: grid;
    grid-template-columns: minmax(0, 1.35fr) minmax(220px, 0.65fr);
    gap: 1.5rem;
    align-items: center;
    padding-bottom: 2rem;
    border-bottom: 1px solid var(--line);
  }

  .shot {
    aspect-ratio: 16 / 10;
    overflow: hidden;
    border-radius: 8px;
    background: linear-gradient(145deg, rgba(23, 22, 37, 0.96), rgba(14, 14, 24, 0.96));
    border: 1px solid var(--line);
    box-shadow: 0 18px 50px rgba(0, 0, 0, 0.22);
    margin-bottom: 1rem;
  }
  .project.first .shot {
    margin-bottom: 0;
  }
  .shot img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: top;
    filter: saturate(0.78) contrast(1.03);
    transition: transform 0.5s ease, filter 0.5s ease;
  }
  .project:hover .shot img {
    transform: scale(1.035);
    filter: saturate(1) contrast(1);
  }
  .project h3 {
    font-size: 1.25rem;
  }
  .meta {
    margin-top: 0.15rem;
    color: var(--muted);
    font-size: 0.88rem;
  }
  .project-summary {
    margin-top: 0.85rem;
    color: var(--ink);
    font-size: 0.96rem;
  }
  .stack,
  .archive-stack {
    margin-top: 0.65rem;
    font-family: var(--font-mono);
    font-size: 0.7rem;
    line-height: 1.6;
    color: var(--accent);
  }
  .plinks {
    display: flex;
    flex-wrap: wrap;
    gap: 1rem;
    margin-top: 0.8rem;
    font-family: var(--font-mono);
    font-size: 0.76rem;
  }

  .archive-title {
    margin-top: 4.5rem;
    margin-bottom: 1.25rem;
  }
  .project-archive {
    border-top: 1px solid var(--line);
  }
  .project-archive > li {
    display: grid;
    grid-template-columns: minmax(150px, 0.7fr) minmax(200px, 1.3fr) auto;
    gap: 1.25rem;
    align-items: center;
    padding: 1.15rem 0;
    border-bottom: 1px solid var(--line);
    transition: padding 0.25s, color 0.25s;
  }
  .project-archive > li:hover {
    padding-left: 0.6rem;
  }
  .project-archive h3 {
    font-size: 1rem;
  }
  .project-archive li > div > p {
    color: var(--muted);
    font-size: 0.8rem;
  }
  .project-archive .archive-stack {
    margin: 0;
    color: var(--muted);
  }

  /* skills */
  .skills .row {
    padding: 1.1rem 1rem;
  }
  dt {
    font-family: var(--font-mono);
    font-size: 0.78rem;
    letter-spacing: 0.04em;
    color: var(--accent);
    padding-top: 0.2rem;
  }
  dd {
    font-size: 1.05rem;
  }

  /* contact */
  .contact-status {
    margin-top: 0;
    margin-bottom: 1.25rem;
  }
  .contact-lead {
    max-width: 38rem;
    font-family: var(--font-display);
    font-size: clamp(1.75rem, 4vw, 2.8rem);
    line-height: 1.2;
    letter-spacing: -0.025em;
    color: var(--ink);
    text-wrap: balance;
  }
  .contact-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 0.75rem;
    margin-top: 2rem;
  }
  .primary-action,
  .secondary-action {
    display: inline-flex;
    align-items: center;
    min-height: 3rem;
    padding: 0.65rem 1.1rem;
    border-radius: 4px;
    font-family: var(--font-mono);
    font-size: 0.78rem;
    transition: background 0.2s, color 0.2s, border-color 0.2s;
  }
  .primary-action {
    background: linear-gradient(135deg, var(--accent), #7c5ce1);
    color: #fff;
    box-shadow: 0 10px 30px rgba(124, 92, 225, 0.18);
  }
  .primary-action:hover {
    background: linear-gradient(135deg, var(--accent-bright), #9275ed);
  }
  .secondary-action {
    border: 1px solid var(--line);
    color: var(--ink);
  }
  .secondary-action:hover {
    border-color: var(--accent);
    color: var(--accent);
  }
  .contact-socials {
    display: flex;
    flex-wrap: wrap;
    gap: 1.25rem;
    margin-top: 2rem;
    font-family: var(--font-mono);
    font-size: 0.76rem;
  }
  .loc {
    margin-top: 1rem;
    font-family: var(--font-mono);
    font-size: 0.76rem;
    color: var(--muted);
  }

  footer {
    padding-top: 2rem;
    border-top: 1px solid var(--line);
    font-family: var(--font-mono);
    font-size: 0.75rem;
    color: var(--muted);
  }

  /* ---------- responsive ---------- */
  @media (max-width: 900px) {
    .mobile-bar {
      position: sticky;
      top: 0;
      z-index: 20;
      display: grid;
      grid-template-columns: auto minmax(0, 1fr) auto;
      align-items: center;
      gap: 1rem;
      min-height: 3.5rem;
      padding: 0 1.25rem;
      background: rgba(9, 9, 15, 0.86);
      border-bottom: 1px solid var(--line);
      backdrop-filter: blur(16px);
    }
    .mobile-name {
      font-family: var(--font-display);
      font-size: 1.1rem;
      font-weight: 500;
    }
    .mobile-name span {
      color: var(--accent);
    }
    .mobile-bar nav {
      display: flex;
      gap: 1rem;
      overflow-x: auto;
      scrollbar-width: none;
    }
    .mobile-bar nav::-webkit-scrollbar {
      display: none;
    }
    .mobile-bar nav a {
      flex: 0 0 auto;
      padding: 1rem 0;
      font-family: var(--font-mono);
      font-size: 0.68rem;
      color: var(--muted);
      text-transform: uppercase;
      letter-spacing: 0.06em;
      border-bottom: 1px solid transparent;
    }
    .mobile-bar nav a.active {
      color: var(--ink);
      border-color: var(--accent);
    }
    .mobile-lang {
      flex: 0 0 auto;
    }
    .mobile-lang button {
      padding: 0.15rem 0.45rem;
    }
    .layout {
      grid-template-columns: 1fr;
      gap: 0;
    }
    .side {
      position: static;
      height: auto;
      padding: 2.75rem 0 0;
      gap: 1.5rem;
    }
    .side nav,
    .side .lang {
      display: none;
    }
    .side-bottom {
      margin-top: 1rem;
    }
    main {
      padding-top: 4rem;
    }
    section {
      scroll-margin-top: 4.5rem;
    }
  }

  @media (max-width: 700px) {
    .featured-projects {
      grid-template-columns: 1fr;
    }
    .project.first {
      grid-column: auto;
      display: block;
    }
    .project.first .shot {
      margin-bottom: 1rem;
    }
    .project-archive > li {
      grid-template-columns: 1fr auto;
    }
    .project-archive .archive-stack {
      grid-column: 1 / -1;
      grid-row: 2;
    }
    .stats {
      grid-template-columns: 1fr;
      gap: 1rem;
    }
  }

  @media (max-width: 560px) {
    .mobile-bar {
      gap: 0.6rem;
      padding-inline: 0.85rem;
    }
    .row {
      grid-template-columns: 1fr;
      gap: 0.35rem;
    }
    .period {
      padding-top: 0;
    }
    .hero {
      font-size: 2.25rem;
    }
  }
</style>
