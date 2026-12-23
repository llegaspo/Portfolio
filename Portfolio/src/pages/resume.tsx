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

function Lines({ list }: { list: ResumeLine[] }) {
  return (
    <ul>
      {list.map(({ name, url, text }) => (
        <li key={name}>
          <strong>{name}</strong>
          {url && (
            <>
              {" "}
              (<a href={url}>{withoutProtocol(url)}</a>)
            </>
          )}
          : {text}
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
          <span>Cebu City, Philippines</span>
          <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
          <a href={`tel:${PROFILE.phoneHref}`}>{PROFILE.phone}</a>
          <a href="https://me.fedder.dev">me.fedder.dev</a>
          <a href={PROFILE.githubUrl}>{withoutProtocol(PROFILE.githubUrl)}</a>
          <a href={PROFILE.linkedinUrl}>{withoutProtocol(PROFILE.linkedinUrl)}</a>
        </p>

        <ResumeSection title="Experience">
          {EXPERIENCES.map(({ role, company, period, bullets }) => (
            <article key={company}>
              <div className="resume-heading">
                <h3>
                  {role}, {company}
                </h3>
                <p>{period}</p>
              </div>
              <ul>
                {bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </article>
          ))}
        </ResumeSection>

        <ResumeSection title="Projects">
          <Lines list={RESUME_PROJECTS} />
        </ResumeSection>

        <ResumeSection title="Skills">
          {SKILL_GROUPS.map(({ label, items }) => (
            <p key={label}>
              <strong>{label}:</strong> {items.join(", ")}
            </p>
          ))}
        </ResumeSection>

        <ResumeSection title="Education">
          <div className="resume-heading">
            <h3>{EDUCATION.school}</h3>
            <p>{EDUCATION.graduation}</p>
          </div>
          <p>
            {EDUCATION.degree}. {EDUCATION.gwa}
          </p>
          <p>{EDUCATION.awards}</p>
        </ResumeSection>

        <ResumeSection title="Competitions">
          <Lines list={ACTIVITIES} />
        </ResumeSection>
      </main>
    </>
  );
}
