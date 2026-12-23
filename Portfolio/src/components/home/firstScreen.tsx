import { Link } from "react-router-dom";
import { LIVE_COUNT, PROJECT_COUNT } from "../../data/projects";
import { Jeepney } from "../jeepney/jeepney";

export default function FirstScreen() {
  return (
    <header id="start" className="first">
      <svg
        className="first-hills"
        viewBox="0 0 1440 200"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d="M0 120Q180 20 380 96T760 70t380 30 300-50v150H0z" fill="#a9d8bd" />
      </svg>
      <div className="first-road" />

      <div className="first-text">
        <h1 data-read>Jed Lordy Legaspo</h1>
        <p data-read>
          I’m a software engineer in Cebu City. I build online stores, web apps and
          games.
        </p>
        <dl data-read>
          <dt>Worked at</dt>
          <dd>iSupply Group, Old.St&nbsp;Labs, Bayoah&nbsp;PH</dd>
          <dt>Built</dt>
          <dd>
            {PROJECT_COUNT} projects, with {LIVE_COUNT} sites live now
          </dd>
          <dt>Studying</dt>
          <dd>Computer Science at UP Cebu</dd>
        </dl>
        <div className="button-row" data-read>
          <a className="button" href="#contact">
            Email me
          </a>
          <Link className="button button-plain" to="/resume">
            See my résumé
          </Link>
        </div>
      </div>

      <div className="first-note" data-read>
        <p>
          <strong>This is a jeepney.</strong> It’s the shared ride people take every
          day in the Philippines. Scroll down and it’ll take you through my work.
        </p>
        <svg width="70" height="74" viewBox="0 0 70 74" aria-hidden="true">
          <path
            d="M58 4C62 34 46 52 20 62M34 46 17 63l22 6"
            fill="none"
            stroke="currentColor"
            strokeWidth="4"
          />
        </svg>
      </div>

      <div className="first-jeepney" data-jeepney>
        <Jeepney label="A red jeepney with characters from Jed’s games on board" />
      </div>
    </header>
  );
}
