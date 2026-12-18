import Head from 'next/head';
import {
  profile,
  highlights,
  experience,
  featured,
  skills,
  earlierWork,
  education,
} from '../data/profile';

const nav = [
  { href: '#experience', label: 'Experience' },
  { href: '#work', label: 'Work' },
  { href: '#skills', label: 'Skills' },
  { href: '#contact', label: 'Contact' },
];

function Arrow() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M4 12L12 4M12 4H5.5M12 4V10.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function SectionHead({ index, title, kicker }) {
  return (
    <header className="section-head">
      <span className="mono label">{index} / {kicker}</span>
      <h2>{title}</h2>
    </header>
  );
}

export default function Home() {
  const title = `${profile.name} · ${profile.role}`;

  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="description" content={profile.headline} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={profile.headline} />
        <meta property="og:type" content="website" />
      </Head>

      <nav className="nav">
        <div className="container nav-inner">
          <a href="#top" className="brand mono">ayman<span className="accent">.</span>data</a>
          <ul>
            {nav.map((n) => (
              <li key={n.href}><a href={n.href}>{n.label}</a></li>
            ))}
          </ul>
          <a className="btn btn-small" href={`mailto:${profile.email}`}>Get in touch</a>
        </div>
      </nav>

      <main id="top">
        <section className="hero container">
          <div className="grid-bg" aria-hidden="true" />
          {profile.available && (
            <p className="status mono"><span className="dot" />Open to Data &amp; AI Engineering roles</p>
          )}
          <h1>
            {profile.name}
            <span className="role">{profile.role}</span>
          </h1>
          <p className="lead">{profile.headline}</p>
          <div className="actions">
            <a className="btn" href="#work">View selected work</a>
            <a className="btn btn-ghost" href={profile.links.linkedin} target="_blank" rel="noreferrer">LinkedIn <Arrow /></a>
            <a className="btn btn-ghost" href={profile.links.github} target="_blank" rel="noreferrer">GitHub <Arrow /></a>
          </div>
          <p className="mono meta">{profile.location}</p>

          <dl className="highlights">
            {highlights.map((h) => (
              <div key={h.label}>
                <dt>{h.value}</dt>
                <dd>{h.label}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="container section about">
          <SectionHead index="01" kicker="About" title="Engineering data that people can trust" />
          <p className="body-lg">{profile.intro}</p>
        </section>

        <section id="experience" className="container section">
          <SectionHead index="02" kicker="Experience" title="Where I have worked" />
          <ol className="timeline">
            {experience.map((job) => (
              <li key={job.company} className="job">
                <div className="job-meta mono">{job.period}</div>
                <div className="job-body">
                  <h3>{job.role} <span className="at">· {job.company}</span></h3>
                  <p>{job.summary}</p>
                  {job.points.length > 0 && (
                    <ul className="points">
                      {job.points.map((p) => <li key={p}>{p}</li>)}
                    </ul>
                  )}
                  <ul className="tags">
                    {job.stack.map((t) => <li key={t}>{t}</li>)}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section id="work" className="container section">
          <SectionHead index="03" kicker="Selected work" title="Featured project" />
          <article className="feature">
            <div className="feature-head">
              <div>
                <span className="mono label accent">Case study</span>
                <h3>{featured.name}</h3>
                <p className="feature-tagline">{featured.tagline}</p>
              </div>
              <a className="btn btn-ghost" href={featured.link} target="_blank" rel="noreferrer">Source <Arrow /></a>
            </div>
            <p className="body-lg">{featured.description}</p>
            <div className="feature-grid">
              {featured.points.map((p) => (
                <div key={p.title} className="card">
                  <h4>{p.title}</h4>
                  <p>{p.text}</p>
                </div>
              ))}
            </div>
            <ul className="tags">
              {featured.stack.map((t) => <li key={t}>{t}</li>)}
            </ul>
          </article>
        </section>

        <section id="skills" className="container section">
          <SectionHead index="04" kicker="Toolkit" title="Skills & technologies" />
          <div className="skills">
            {skills.map((s) => (
              <div key={s.group} className="skill">
                <h4 className="mono">{s.group}</h4>
                <ul>
                  {s.items.map((i) => <li key={i}>{i}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="container section">
          <SectionHead index="05" kicker="Foundations" title="Earlier software projects" />
          <div className="projects">
            {earlierWork.map((p) => (
              <a key={p.title} className="project" href={p.link} target="_blank" rel="noreferrer">
                <div className="thumb">
                  <img src={p.image} alt={`${p.title} screenshot`} />
                </div>
                <div className="project-body">
                  <h4>{p.title} <Arrow /></h4>
                  <p>{p.description}</p>
                  <ul className="tags small">
                    {p.tags.map((t) => <li key={t}>{t}</li>)}
                  </ul>
                </div>
              </a>
            ))}
          </div>

          <div className="education">
            <h4 className="mono label">Education &amp; certification</h4>
            <ul>
              {education.map((e) => (
                <li key={e.title}><span>{e.title}</span><span className="mono muted">{e.period}</span></li>
              ))}
            </ul>
          </div>
        </section>

        <section id="contact" className="container section contact">
          <span className="mono label">06 / Contact</span>
          <h2>Let&rsquo;s build something data-driven.</h2>
          <p className="body-lg">I am open to Data Engineering, ML Engineering and AI Engineering roles, as well as freelance data projects.</p>
          <a className="email" href={`mailto:${profile.email}`}>{profile.email}</a>
          <div className="actions">
            <a className="btn" href={`mailto:${profile.email}`}>Send an email</a>
            <a className="btn btn-ghost" href={profile.links.linkedin} target="_blank" rel="noreferrer">LinkedIn <Arrow /></a>
            <a className="btn btn-ghost" href={profile.links.github} target="_blank" rel="noreferrer">GitHub <Arrow /></a>
          </div>
        </section>
      </main>

      <footer className="footer container mono">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <a href="#top">Back to top ↑</a>
      </footer>
    </>
  );
}
