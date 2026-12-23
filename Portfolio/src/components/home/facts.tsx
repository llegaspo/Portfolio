import { EDUCATION, HOME_SKILLS } from "../../data/portfolio";

export default function Facts() {
  return (
    <div className="facts">
      <div>
        <h2>What I build with</h2>
        <dl>
          {HOME_SKILLS.map(({ label, items }) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{items.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div>
        <h2>UP Cebu</h2>
        <dl>
          {EDUCATION.home.map(({ label, value }) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
