import type { ReactNode } from "react";
import TopBar from "../components/layout/topBar";
import {
  ACTIVITIES,
  EDUCATION,
  EXPERIENCES,
  PROFILE,
  SKILL_GROUPS,
} from "../data/portfolio";
import { getProject, type Project } from "../data/projects";
import { usePageTitle } from "../lib/usePageTitle";

const PROJECTS = ["jassynote", "luma-convert"]
  .map(getProject)
  .filter((project): project is Project => project !== undefined);

const withoutProtocol = (url: string) => url.replace(/^https?:\/\//, "");

function ResumeSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2>{title}</h2>
      {children}
    </section>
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
          <ul>
            {PROJECTS.map(({ id, title, summary, builtWith, liveUrl }) => (
              <li key={id}>
                <strong>{title}</strong>
                {liveUrl && (
                  <>
                    {" "}
                    (<a href={liveUrl}>{withoutProtocol(liveUrl)}</a>)
                  </>
                )}
                : {summary} Built with {builtWith.join(", ")}.
              </li>
            ))}
            <li>
              <strong>Games:</strong> Crown Circuit, Jarmates and Nine Stars, made for
              Android and coming soon.
            </li>
          </ul>
        </ResumeSection>

        <ResumeSection title="Education">
          <div className="resume-heading">
            <h3>{EDUCATION.school}</h3>
            <p>{EDUCATION.graduation}</p>
          </div>
          <p>
            {EDUCATION.degree}. {EDUCATION.gwa}
          </p>
          <ul>
            {EDUCATION.academicNotes.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
        </ResumeSection>

        <ResumeSection title="Activities">
          <ul>
            {ACTIVITIES.map(({ id, title, result, fullDesc }) => (
              <li key={id}>
                <strong>
                  {title}
                  {result.includes("Top") && ` (${result})`}:
                </strong>{" "}
                {fullDesc}
              </li>
            ))}
          </ul>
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
