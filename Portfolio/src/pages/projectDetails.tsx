import { Link, useParams } from "react-router-dom";
import { Passenger } from "../components/jeepney/jeepney";
import TopBar from "../components/layout/topBar";
import VisitSite from "../components/visitSite";
import { getProject, GROUPS, nextProject, type Project } from "../data/projects";
import { usePageTitle } from "../lib/usePageTitle";

function Picture({ project: { group, image, passenger, title } }: { project: Project }) {
  if (!image) {
    return (
      <div
        className="project-panel"
        data-color={GROUPS.find(({ id }) => id === group)?.color}
      >
        <Passenger index={passenger} />
      </div>
    );
  }
  return (
    <img
      className="project-picture"
      {...image}
      fetchPriority="high"
      sizes="(min-width: 1201px) 1136px, calc(100vw - 36px)"
      alt={group === "games" ? `${title} artwork` : `${title} screenshot`}
    />
  );
}

export default function ProjectDetails() {
  const { id = "" } = useParams();
  const project = getProject(id);
  usePageTitle(project?.title ?? "Project not found");

  if (!project) {
    return (
      <>
        <TopBar />
        <main className="band">
          <div className="wrap">
            <h1>Project not found</h1>
            <p className="page-intro">
              This address doesn’t match any of my projects.
            </p>
            <Link className="button" to="/#more">
              See all my work
            </Link>
          </div>
        </main>
      </>
    );
  }

  const { title, summary, role, madeFor, background, did, hardest, builtWith } = project;
  const next = nextProject(id);

  return (
    <>
      <TopBar />
      <main className="band project">
        <div className="wrap">
          <h1>{title}</h1>
          <p className="page-intro">{summary}</p>
          {project.liveUrl ? (
            <VisitSite className="button" url={project.liveUrl} title={title} />
          ) : (
            <p className="project-status">{project.status}</p>
          )}

          <dl className="project-key">
            <div>
              <dt>My role</dt>
              <dd>{role}</dd>
            </div>
            <div>
              <dt>Made for</dt>
              <dd>{madeFor}</dd>
            </div>
            <div>
              <dt>Built with</dt>
              <dd>{builtWith.join(", ")}</dd>
            </div>
          </dl>
          <Picture project={project} />

          <section className="project-part">
            <h2>Background</h2>
            <p>{background}</p>
          </section>
          <section className="project-part">
            <h2>What I did</h2>
            <ul>
              {did.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
          {hardest && (
            <section className="project-part">
              <h2>The hardest part</h2>
              <p>{hardest}</p>
            </section>
          )}

          <nav className="project-more" aria-label="More projects">
            <p>
              Next project: <Link to={`/project/${next.id}`}>{next.title}</Link>
            </p>
            <Link to="/#more">See all my work</Link>
          </nav>
        </div>
      </main>
    </>
  );
}
