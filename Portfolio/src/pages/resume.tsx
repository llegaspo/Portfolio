import type { ReactNode } from "react";
import TopBar from "../components/layout/topBar";
import {
  ACTIVITIES,
  EDUCATION,
  EXPERIENCES,
  PROFILE,
  RESUME_PROJECTS,
  SKILL_GROUPS,
  type ResumeLine,
} from "../data/portfolio";
import { usePageTitle } from "../lib/usePageTitle";

const withoutProtocol = (url: string) => url.replace(/^https?:\/\//, "");

function ResumeSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2>{title}</h2>
      {children}
    </section>
  );
}

/** Shows `**words**` in bold. */
function Bold({ text }: { text: string }) {
  return text.split("**").map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : part));
}

function Lines({ list }: { list: ResumeLine[] }) {
  return (
    <ul>
      {list.map(({ name, note, url, text }) => (
        <li key={name}>
          <strong>{name}</strong>
          {note && (
            <>
              {" "}
              (<em>{note}</em>)
            </>
          )}
          {url && (
            <>
              {" "}
              (<a href={url}>{withoutProtocol(url)}</a>)
            </>
          )}
          : <Bold text={text} />
        </li>
      ))}
    </ul>
  );
}

/** `pnpm resume` prints this page to public/resume.pdf. Run it after any change here. */
export default function Resume() {
  usePageTitle("Resume");

  return (
    <>
      <TopBar />
      <main className="resume">
        <div className="button-row">
          <a className="button" href={PROFILE.resumeUrl} download>
            Download PDF
          </a>
          <a
            className="button button-outline"
            href={PROFILE.resumeUrl}
            target="_blank"
            rel="noreferrer"
          >
            Open PDF
          </a>
        </div>

        <h1>{PROFILE.name}</h1>
        <p className="resume-contact">
          <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
          <a href={`tel:${PROFILE.phoneHref}`}>{PROFILE.phone}</a>
          <a href="https://me.fedder.dev">me.fedder.dev</a>
          <a href={PROFILE.githubUrl}>{withoutProtocol(PROFILE.githubUrl)}</a>
          <a className="screen-only" href={PROFILE.linkedinUrl}>
            {withoutProtocol(PROFILE.linkedinUrl)}
          </a>
        </p>

        <ResumeSection title="Experience">
          {EXPERIENCES.map(({ role, company, period, bullets }) => (
            <article key={company}>
              <div className="resume-heading">
                <h3>
                  {role} <span>— {company}</span>
                </h3>
                <p>{period}</p>
              </div>
              <ul>
                {bullets.map((bullet) => (
                  <li key={bullet}>
                    <Bold text={bullet} />
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </ResumeSection>

        <ResumeSection title="Projects">
          <Lines list={RESUME_PROJECTS} />
        </ResumeSection>

        <ResumeSection title="Education">
          <div className="resume-heading">
            <h3>{EDUCATION.school}</h3>
            <p>{EDUCATION.location}</p>
          </div>
          <p>
            {EDUCATION.degree}, {EDUCATION.graduation}. {EDUCATION.gwa}
          </p>
          {EDUCATION.awards.map((award) => (
            <p key={award}>{award}</p>
          ))}
        </ResumeSection>

        <ResumeSection title="Activities">
          <Lines list={ACTIVITIES} />
        </ResumeSection>

        <ResumeSection title="Technical Skills">
          {SKILL_GROUPS.map(({ label, items }) => (
            <p key={label}>
              <strong>{label}:</strong> {items.join(", ")}
            </p>
          ))}
        </ResumeSection>
      </main>
    </>
  );
}
