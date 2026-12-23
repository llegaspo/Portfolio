import { Link } from "react-router-dom";
import { GROUPS, otherProjects } from "../../data/projects";
import VisitSite from "../visitSite";
import Facts from "./facts";

export default function MoreWork() {
  return (
    <section id="more" className="band">
      <div className="wrap">
        <h2>More of my work</h2>
        <div className="more">
          {GROUPS.map((group) => (
            <div key={group.id} data-color={group.color}>
              <h3>{group.title}</h3>
              <ul>
                {otherProjects(group.id).map(({ id, title, line, liveUrl, status }) => (
                  <li key={id}>
                    <Link className="more-name" to={`/project/${id}`}>
                      {title}
                    </Link>
                    <p>{line}</p>
                    {liveUrl ? (
                      <VisitSite url={liveUrl} title={title} />
                    ) : (
                      <p className="more-status">{status}</p>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <Facts />
      </div>
    </section>
  );
}
