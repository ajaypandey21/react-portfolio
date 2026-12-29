import type { ReactNode } from "react";
import "@fontsource-variable/eb-garamond/wght.css";
import "@fontsource-variable/eb-garamond/wght-italic.css";
import {
  certifications,
  education,
  figureCaptions,
  jobs,
  minorProjects,
  profile,
  projects,
  sections,
  skills,
  type Photo,
  type Project,
} from "../content";
import { Figure } from "../figures/Figure";
import { useContactForm } from "../lib/useContactForm";
import "./folio.css";

const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"];

/** 2026 -> "MMXXVI", for the imprint line of the title page. */
function toRoman(value: number) {
  const numerals: [number, string][] = [
    [1000, "M"],
    [900, "CM"],
    [500, "D"],
    [400, "CD"],
    [100, "C"],
    [90, "XC"],
    [50, "L"],
    [40, "XL"],
    [10, "X"],
    [9, "IX"],
    [5, "V"],
    [4, "IV"],
    [1, "I"],
  ];
  let rest = value;
  let result = "";
  for (const [amount, numeral] of numerals) {
    while (rest >= amount) {
      result += numeral;
      rest -= amount;
    }
  }
  return result;
}

const year = new Date().getFullYear();

/** Keeps a date range such as "2024 – 2025" on one line. */
const unbroken = (text: string) => text.replaceAll(" ", "\u00a0");

/** What each chapter is called on the page, and the note beside it in the contents. */
const chapters: Record<(typeof sections)[number]["id"], { title: string; note: string }> = {
  about: { title: "About", note: "who I am, and what I am looking for" },
  work: { title: "Selected work", note: `${projects.length} projects, and ${minorProjects.length} shorter ones` },
  experience: { title: "Experience", note: `${jobs.length} roles, ${jobs[jobs.length - 1].start.slice(-4)} to ${jobs[0].end.slice(-4)}` },
  skills: { title: "Skills and training", note: "tools, degrees and a certificate" },
  contact: { title: "Contact", note: "a form, and an address" },
};

function Ornament() {
  return (
    <div className="folio-ornament" aria-hidden="true">
      <span />
    </div>
  );
}

function External({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

function ChapterHead({ id }: { id: keyof typeof chapters }) {
  const index = sections.findIndex((section) => section.id === id);
  return (
    <header className="folio-chapter__head">
      <p className="folio-chapter__numeral" aria-hidden="true">
        {ROMAN[index]}
      </p>
      <h2 className="folio-chapter__title">{chapters[id].title}</h2>
    </header>
  );
}

/** A margin column beside a main column: the book's outer margin and its text block. */
function Row({ aside, children, className = "" }: { aside?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <div className={`folio-row ${className}`}>
      <div className="folio-row__aside">{aside}</div>
      <div className="folio-row__main">{children}</div>
    </div>
  );
}

function Plate({ photo, number, tall = false }: { photo: Photo; number: number; tall?: boolean }) {
  return (
    <figure className={tall ? "folio-plate folio-plate--tall" : "folio-plate"}>
      <a
        className="folio-plate__frame"
        href={photo.src}
        target="_blank"
        rel="noopener noreferrer"
        title="Open at full size"
      >
        <img src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} loading="lazy" />
      </a>
      <figcaption>
        <span className="folio-caps">Plate {ROMAN[number - 1]}.</span> {photo.caption}
      </figcaption>
    </figure>
  );
}

function Points({ points }: { points: Project["points"] }) {
  return (
    <dl className="folio-points">
      {points.map((point) => (
        <div key={point.label}>
          <dt>{point.label}</dt>
          <dd>{point.text}</dd>
        </div>
      ))}
    </dl>
  );
}

function Entry({ project, index, figureNumber }: { project: Project; index: number; figureNumber: number }) {
  const [lead, ...rest] = project.photos ?? [];
  const tall = rest.find((photo) => photo.height > photo.width);
  const wide = rest.filter((photo) => photo !== tall);

  return (
    <Row
      className="folio-entry"
      aside={
        <dl className="folio-meta">
          <div>
            <dt>Entry</dt>
            <dd>No. {index + 1}</dd>
          </div>
          <div>
            <dt>Period</dt>
            <dd>{unbroken(project.period)}</dd>
          </div>
          {project.link && (
            <div>
              <dt>See it</dt>
              <dd>
                <External href={project.link.url}>{project.link.label}</External>
              </dd>
            </div>
          )}
          <div>
            <dt>Made with</dt>
            <dd>{project.stack.join(", ")}</dd>
          </div>
        </dl>
      }
    >
      <article id={`work-${project.id}`}>
        <h3 className="folio-entry__title">{project.title}</h3>
        <p className="folio-entry__subtitle">{project.subtitle}</p>
        <p className="folio-prose">{project.summary}</p>

        {lead && <Plate photo={lead} number={1} />}

        {project.figure && (
          <figure className="folio-plate folio-plate--figure">
            <div className="folio-plate__frame">
              <Figure id={project.figure} />
            </div>
            <figcaption>
              <span className="folio-caps">Fig. {figureNumber}.</span> {figureCaptions[project.figure]}
            </figcaption>
          </figure>
        )}

        <Points points={project.points} />

        {rest.length > 0 && (
          <div className={tall ? "folio-plates folio-plates--with-tall" : "folio-plates"}>
            <div className="folio-plates__wide">
              {wide.map((photo) => (
                <Plate key={photo.src} photo={photo} number={(project.photos ?? []).indexOf(photo) + 1} />
              ))}
            </div>
            {tall && <Plate photo={tall} number={(project.photos ?? []).indexOf(tall) + 1} tall />}
          </div>
        )}
      </article>
    </Row>
  );
}

function ContactForm() {
  const { fields, setField, status, submit } = useContactForm();

  return (
    <form className="folio-form" onSubmit={submit}>
      <div className="folio-form__pair">
        <label>
          <span className="folio-caps">Your name</span>
          <input
            type="text"
            name="name"
            autoComplete="name"
            required
            value={fields.name}
            onChange={(event) => setField("name", event.target.value)}
          />
        </label>
        <label>
          <span className="folio-caps">Your email</span>
          <input
            type="email"
            name="email"
            autoComplete="email"
            required
            value={fields.email}
            onChange={(event) => setField("email", event.target.value)}
          />
        </label>
      </div>
      <label>
        <span className="folio-caps">Message</span>
        <textarea
          name="message"
          rows={5}
          required
          value={fields.message}
          onChange={(event) => setField("message", event.target.value)}
        />
      </label>
      <div className="folio-form__foot">
        <button type="submit" disabled={status === "sending"}>
          {status === "sending" ? "Sending" : "Send the message"}
        </button>
        <p className="folio-form__status" role="status">
          {status === "sent" && "Sent. Thank you, I will reply soon."}
          {status === "failed" && (
            <>
              The form could not send. Please write to{" "}
              <a href={`mailto:${profile.email}`}>{profile.email}</a> instead.
            </>
          )}
        </p>
      </div>
    </form>
  );
}

export default function Folio() {
  const withFigures = projects.filter((project) => project.figure);

  return (
    <div className="folio" id="top">
      <a className="folio-skip" href="#about">
        Skip to the text
      </a>

      <header className="folio-head">
        <a className="folio-head__name folio-caps" href="#top">
          {profile.name}
        </a>
        <nav className="folio-head__nav" aria-label="Chapters">
          <ul>
            {sections.map((section) => (
              <li key={section.id}>
                <a className="folio-caps" href={`#${section.id}`}>
                  {section.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="folio-head__tools">
          <a className="folio-caps folio-head__contents" href="#contents">
            Contents
          </a>
          <a className="folio-caps" href={profile.resume.href} download={profile.resume.filename}>
            Résumé
          </a>
        </div>
      </header>

      <main>
        <section
          className={profile.portrait ? "folio-title folio-title--spread" : "folio-title"}
          aria-labelledby="folio-name"
        >
          {profile.portrait && (
            <figure className="folio-frontis">
              <div className="folio-plate__frame">
                <img src={profile.portrait} alt={`Portrait of ${profile.name}`} />
              </div>
              <figcaption>
                <span className="folio-caps">Frontispiece.</span> {profile.name}, {profile.locationShort}.
              </figcaption>
            </figure>
          )}
          <div className="folio-title__page">
            <p className="folio-caps folio-title__kicker">A portfolio of work</p>
            <h1 id="folio-name">{profile.name}</h1>
            <p className="folio-title__role">{profile.title}</p>
            <Ornament />
            <p className="folio-title__lede">{profile.lede}</p>
            <p className="folio-caps folio-title__imprint">
              {profile.locationShort.split(",")[0]} <span aria-hidden="true">·</span>{" "}
              <abbr title={String(year)}>{toRoman(year)}</abbr>
            </p>
            <p className="folio-title__status">{profile.availability}.</p>
            <p className="folio-title__actions">
              <a href={profile.resume.href} download={profile.resume.filename}>
                Download the résumé
              </a>
              <a href="#contact">Write to me</a>
            </p>
          </div>
        </section>

        <nav className="folio-contents" id="contents" aria-labelledby="folio-contents-title">
          <h2 className="folio-caps" id="folio-contents-title">
            Contents
          </h2>
          <ol>
            {sections.map((section, index) => (
              <li key={section.id}>
                <a href={`#${section.id}`}>
                  <span className="folio-contents__numeral">{ROMAN[index]}</span>
                  <span className="folio-contents__title">{chapters[section.id].title}</span>
                  <span className="folio-contents__leader" aria-hidden="true" />
                  <span className="folio-contents__note">{chapters[section.id].note}</span>
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <section className="folio-chapter" id="about">
          <ChapterHead id="about" />
          <Row
            aside={
              <dl className="folio-meta">
                {profile.facts.map((fact) => (
                  <div key={fact.label}>
                    <dt>{fact.label}</dt>
                    <dd>{fact.value}</dd>
                  </div>
                ))}
              </dl>
            }
          >
            <div className="folio-prose folio-prose--opening">
              {profile.intro.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </Row>
        </section>

        <section className="folio-chapter" id="work">
          <ChapterHead id="work" />
          {projects.map((project, index) => (
            <Entry
              key={project.id}
              project={project}
              index={index}
              figureNumber={withFigures.indexOf(project) + 1}
            />
          ))}

          <Row className="folio-minor" aside={<p className="folio-caps folio-row__label">Earlier and smaller work</p>}>
            <ul className="folio-minor__list">
              {minorProjects.map((item) => (
                <li key={item.id}>
                  <h3>{item.title}</h3>
                  <p className="folio-minor__context">
                    {item.context}
                    {item.period && <>, {unbroken(item.period)}</>}
                  </p>
                  <p>{item.text}</p>
                  <p className="folio-minor__stack">{item.stack.join(", ")}</p>
                </li>
              ))}
            </ul>
          </Row>
        </section>

        <section className="folio-chapter" id="experience">
          <ChapterHead id="experience" />
          {jobs.map((job) => (
            <Row
              key={job.id}
              className="folio-job"
              aside={
                <p className="folio-job__when">
                  <span className="folio-job__dates">
                    {unbroken(`${job.start} – ${job.end}`)}
                  </span>
                  <span>{job.location}</span>
                  {job.note && <span>{job.note}</span>}
                </p>
              }
            >
              <h3 className="folio-job__role">{job.role}</h3>
              <p className="folio-job__company folio-caps">{job.company}</p>
              <ul className="folio-job__points">
                {job.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </Row>
          ))}
        </section>

        <section className="folio-chapter" id="skills">
          <ChapterHead id="skills" />
          <Row aside={<p className="folio-caps folio-row__label">An index of tools</p>}>
            <dl className="folio-index">
              {skills.map((group) => (
                <div key={group.id}>
                  <dt>{group.label}</dt>
                  <dd>{group.items.join(", ")}</dd>
                </div>
              ))}
            </dl>
          </Row>
          <Row className="folio-training" aside={<p className="folio-caps folio-row__label">Education</p>}>
            <ul className="folio-degrees">
              {education.map((item) => (
                <li key={item.id}>
                  <h3>{item.degree}</h3>
                  <p>
                    {item.school}, {item.place}
                  </p>
                  <p className="folio-degrees__years">{unbroken(item.years)}</p>
                </li>
              ))}
            </ul>
          </Row>
          <Row className="folio-training" aside={<p className="folio-caps folio-row__label">Certification</p>}>
            <ul className="folio-degrees">
              {certifications.map((item) => (
                <li key={item.id}>
                  <h3>{item.name}</h3>
                  <p>
                    {item.issuer}. <External href={item.url}>View the certificate</External>
                  </p>
                  <p className="folio-degrees__years">{item.year}</p>
                </li>
              ))}
            </ul>
          </Row>
        </section>

        <section className="folio-chapter" id="contact">
          <ChapterHead id="contact" />
          <Row
            aside={
              <dl className="folio-meta">
                <div>
                  <dt>Email</dt>
                  <dd>
                    <a href={`mailto:${profile.email}`}>{profile.email}</a>
                  </dd>
                </div>
                <div>
                  <dt>GitHub</dt>
                  <dd>
                    <External href={profile.github.url}>{profile.github.label}</External>
                  </dd>
                </div>
                <div>
                  <dt>LinkedIn</dt>
                  <dd>
                    <External href={profile.linkedin.url}>{profile.linkedin.label}</External>
                  </dd>
                </div>
                <div>
                  <dt>Résumé</dt>
                  <dd>
                    <a href={profile.resume.href} download={profile.resume.filename}>
                      Download the PDF
                    </a>
                  </dd>
                </div>
                <div>
                  <dt>Based in</dt>
                  <dd>{profile.location}</dd>
                </div>
              </dl>
            }
          >
            <p className="folio-contact__lede">
              {profile.availability}. Write to{" "}
              <a href={`mailto:${profile.email}`}>{profile.email}</a>, or use the form.
            </p>
            <ContactForm />
          </Row>
        </section>
      </main>

      <footer className="folio-colophon">
        <Ornament />
        <p>
          Set in EB Garamond. © {year} {profile.name}.
        </p>
        <p>
          <a href="#top">Return to the title page</a>
        </p>
      </footer>
    </div>
  );
}
