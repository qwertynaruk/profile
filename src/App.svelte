<script>
  import { onMount } from 'svelte';
  import { reveal } from './lib/reveal.js';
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
    'certificates',
    'contact'
  ];

  let active = $state('about');
  let glow = $state({ x: 300, y: 200 });

  function onMove(e) {
    glow = { x: e.clientX, y: e.clientY };
  }

  onMount(() => {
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
  style="background: radial-gradient(520px circle at {glow.x}px {glow.y}px, rgba(255,122,69,0.10), transparent 70%)"
></div>

<a class="skip" href="#about">{t(ui.skip)}</a>

<div class="layout">
  <header class="side">
    <div class="side-top">
      <img class="avatar" src={profile.photo} alt={t(profile.name)} width="88" height="88" />
      <h1>{t(profile.name)}</h1>
      <p class="role">{t(profile.role)}</p>
      <p class="tagline">{t(profile.tagline)}</p>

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
          <li><a href={l.href} target="_blank" rel="noreferrer">{l.label} ↗</a></li>
        {/each}
      </ul>
      <div class="lang" role="group" aria-label="Language">
        <button class:on={lang.current === 'en'} onclick={() => setLang('en')}>EN</button>
        <button class:on={lang.current === 'th'} onclick={() => setLang('th')}>TH</button>
      </div>
    </div>
  </header>

  <main>
    <section id="about">
      <h2 class="label">{t(ui.nav.about)}</h2>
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
      <ul class="projects">
        {#each projects as p, i}
          <li class="project" use:reveal={(i % 2) * 80}>
            <div class="shot">
              <img src={p.thumb} alt="" loading="lazy" decoding="async" />
            </div>
            <h3>{p.name}</h3>
            <p class="meta">{t(p.type)}</p>
            <p class="stack">{p.stack}</p>
            <p class="plinks">
              {#each p.links as l}
                <a href={l.href} target="_blank" rel="noreferrer">{l.label} ↗</a>
              {/each}
            </p>
          </li>
        {/each}
      </ul>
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

    <section id="certificates">
      <h2 class="label">{t(ui.nav.certificates)}</h2>
      {#if certificates.length}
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
      {:else}
        <p class="summary">{t(ui.noCerts)}</p>
      {/if}
    </section>

    <section id="contact">
      <h2 class="label">{t(ui.nav.contact)}</h2>
      <p class="contact-lead" use:reveal>{t(ui.contactLead)}</p>
      <a class="big" href={profile.phone.href} use:reveal={80}>{profile.phone.display}</a>
      <p class="loc">{t(profile.location)}</p>
      <a class="cv" href={profile.cv} download>{t(ui.downloadCv)} ↓</a>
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
    border: 1px solid var(--line);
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

  nav {
    margin-top: clamp(1.5rem, 4vh, 3rem);
  }

  nav a {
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

  nav a:hover,
  nav a.active {
    color: var(--ink);
  }

  nav a.active .bar {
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
    gap: 1.25rem;
    font-family: var(--font-mono);
    font-size: 0.78rem;
  }

  .socials a,
  .plinks a,
  .cv {
    color: var(--muted);
    border-bottom: 1px solid transparent;
    transition: color 0.2s, border-color 0.2s;
  }
  .socials a:hover,
  .plinks a:hover,
  .cv:hover {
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
    color: var(--muted);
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
  .rows .row:hover {
    background: var(--surface);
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
  .projects {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 2.5rem 1.75rem;
  }
  .shot {
    aspect-ratio: 16 / 10;
    overflow: hidden;
    border-radius: 6px;
    background: var(--surface);
    border: 1px solid var(--line);
    margin-bottom: 1rem;
  }
  .shot img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: top;
    transition: transform 0.5s ease;
  }
  .project:hover .shot img {
    transform: scale(1.04);
  }
  .project h3 {
    font-size: 1.15rem;
  }
  .meta {
    margin-top: 0.15rem;
    color: var(--muted);
    font-size: 0.9rem;
  }
  .stack {
    margin-top: 0.4rem;
    font-family: var(--font-mono);
    font-size: 0.72rem;
    color: var(--accent);
  }
  .plinks {
    display: flex;
    gap: 1rem;
    margin-top: 0.7rem;
    font-family: var(--font-mono);
    font-size: 0.78rem;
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
  .contact-lead {
    font-size: 1.1rem;
    color: var(--muted);
    max-width: 30rem;
  }
  .big {
    display: inline-block;
    margin-top: 1rem;
    font-family: var(--font-display);
    font-size: clamp(1.9rem, 4vw, 2.9rem);
    letter-spacing: -0.01em;
    background: linear-gradient(var(--accent), var(--accent)) 0 100% / 100% 1px no-repeat;
    padding-bottom: 0.15rem;
    transition: color 0.2s;
  }
  .big:hover {
    color: var(--accent);
  }
  .loc {
    margin-top: 1.25rem;
    font-family: var(--font-mono);
    font-size: 0.8rem;
    color: var(--muted);
  }
  .cv {
    display: inline-block;
    margin-top: 1.5rem;
    font-family: var(--font-mono);
    font-size: 0.82rem;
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
    .layout {
      grid-template-columns: 1fr;
      gap: 0;
    }
    .side {
      position: static;
      height: auto;
      padding: 3rem 0 0;
      gap: 1.5rem;
    }
    nav {
      display: none;
    }
    .side-bottom {
      margin-top: 1.5rem;
    }
    main {
      padding-top: 3rem;
    }
  }

  @media (max-width: 640px) {
    .projects {
      grid-template-columns: 1fr;
    }
    .stats {
      grid-template-columns: 1fr;
      gap: 1rem;
    }
  }

  @media (max-width: 560px) {
    .row {
      grid-template-columns: 1fr;
      gap: 0.35rem;
    }
    .period {
      padding-top: 0;
    }
  }
</style>
