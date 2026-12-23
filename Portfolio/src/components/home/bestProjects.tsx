import { Link } from "react-router-dom";
import { bestProjects } from "../../data/projects";
import VisitSite from "../visitSite";

export default function BestProjects() {
  return (
    <section id="projects" className="band band-butter">
      <div className="wrap">
        <h2>My best projects</h2>
        <div className="best">
          {bestProjects().map(({ id, title, summary, image, liveUrl }, index) => (
            <article key={id}>
              {image && (
                // The same link is below in words, so this one is for the mouse only.
                <Link
                  className="best-picture"
                  to={`/project/${id}`}
                  tabIndex={-1}
                  aria-hidden="true"
                >
                  <img
                    {...image}
                    sizes={`(min-width: 901px) ${index === 0 ? 690 : 548}px, calc(100vw - 36px)`}
                    alt=""
                    loading="lazy"
                  />
                </Link>
              )}
              <h3>{title}</h3>
              <p>{summary}</p>
              <div className="best-links">
                {liveUrl && <VisitSite url={liveUrl} title={title} />}
                <Link to={`/project/${id}`}>
                  See details<span className="sr-only">: {title}</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
