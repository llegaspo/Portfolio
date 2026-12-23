import { EXPERIENCES } from "../../data/portfolio";

export default function Jobs() {
  return (
    <section id="experience" className="band">
      <div className="wrap">
        <h2>Where I’ve worked</h2>
        <ol className="jobs">
          {EXPERIENCES.map(({ company, home }) => (
            <li key={company}>
              <p className="jobs-dates">{home.dates}</p>
              <div>
                <h3>{home.name ?? company}</h3>
                <p>{home.title}</p>
              </div>
              <p>{home.line}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
