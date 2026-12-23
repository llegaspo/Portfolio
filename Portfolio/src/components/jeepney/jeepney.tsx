import { Fragment, type ReactNode } from "react";

type PassengerIndex = 0 | 1 | 2 | 3 | 4;

/** Each passenger is drawn where they sit, with the box that crops them out alone. */
const PASSENGERS: { box: string; art: ReactNode }[] = [
  {
    box: "48 66 52 58",
    art: (
      <g>
        <path d="M52 124V96q0-22 22-22t22 22v28z" fill="#4cc763" />
        <g className="blink">
          <circle cx="66" cy="92" r="6" fill="#fff" />
          <circle cx="82" cy="92" r="6" fill="#fff" />
          <circle cx="67" cy="93" r="3" />
          <circle cx="83" cy="93" r="3" />
        </g>
        <path
          d="M68 106q6 5 12 0"
          stroke="#17122b"
          strokeWidth="2.5"
          fill="none"
        />
      </g>
    ),
  },
  {
    box: "112 66 48 58",
    art: (
      <g>
        <path d="M116 124V92q0-20 20-20t20 20v32z" fill="#3aa0f2" />
        <g className="blink" style={{ animationDelay: "-1.4s" }}>
          <circle cx="129" cy="92" r="6" fill="#fff" />
          <circle cx="144" cy="92" r="6" fill="#fff" />
          <path d="M123 92h12M138 92h12" stroke="#17122b" strokeWidth="3" />
        </g>
        <path d="M130 106h12" stroke="#17122b" strokeWidth="2.5" />
      </g>
    ),
  },
  {
    box: "178 66 68 58",
    art: (
      <g>
        <ellipse cx="196" cy="86" rx="13" ry="8" fill="#cfeee0" />
        <ellipse cx="228" cy="86" rx="13" ry="8" fill="#cfeee0" />
        <ellipse cx="212" cy="102" rx="20" ry="24" fill="#ffd27a" />
        <path d="M193 108h38M195 117h34" stroke="#6b3f22" strokeWidth="5" />
        <g className="blink" style={{ animationDelay: "-2.6s" }}>
          <circle cx="205" cy="94" r="3" />
          <circle cx="219" cy="94" r="3" />
        </g>
      </g>
    ),
  },
  {
    box: "248 66 50 58",
    art: (
      <g>
        <path d="M252 124V94q0-20 21-20t21 20v30z" fill="#ff4b62" />
        <g className="blink" style={{ animationDelay: "-3.3s" }}>
          <circle cx="266" cy="94" r="6" fill="#fff" />
          <circle cx="281" cy="94" r="6" fill="#fff" />
          <circle cx="267" cy="95" r="3" />
          <circle cx="280" cy="95" r="3" />
        </g>
        <path d="M258 84l12 5m18-5-12 5" stroke="#17122b" strokeWidth="3" />
        <path
          d="M266 108q7-5 14 0"
          stroke="#17122b"
          strokeWidth="2.5"
          fill="none"
        />
      </g>
    ),
  },
  {
    box: "308 66 46 58",
    art: (
      <g>
        <path d="M312 124V98q0-18 18-18t18 18v26z" fill="#9a5cf0" />
        <circle cx="330" cy="96" r="8" fill="#fff" className="blink" />
        <circle cx="331" cy="97" r="4" />
        <path
          d="M322 110q8 6 16 0"
          stroke="#17122b"
          strokeWidth="2.5"
          fill="none"
        />
      </g>
    ),
  },
];

export function Passenger({
  index,
  className,
}: {
  index: PassengerIndex;
  className?: string;
}) {
  const { box, art } = PASSENGERS[index];
  return (
    <svg viewBox={box} className={className} aria-hidden="true">
      {art}
    </svg>
  );
}

/** Without a label the drawing is decoration, so screen readers skip it. */
export function Jeepney({
  className,
  label,
}: {
  className?: string;
  label?: string;
}) {
  return (
    <svg
      viewBox="0 -8 620 256"
      className={className}
      {...(label
        ? { role: "img", "aria-label": label }
        : { "aria-hidden": true })}
    >
      {/* Bags on the roof */}
      <g>
        <rect x="92" y="2" width="70" height="28" fill="#b9793f" />
        <rect x="100" y="2" width="12" height="28" fill="#e7b26f" />
        <rect x="170" y="8" width="54" height="22" fill="#08794b" />
        <rect x="232" y="-6" width="46" height="36" fill="#c98b4c" />
        <path d="M232 8h46" stroke="#8a5a2a" strokeWidth="4" />
        <path
          d="M60 30V14h310v16"
          fill="none"
          stroke="#dcd8e6"
          strokeWidth="5"
        />
      </g>
      {/* Roof and inside */}
      <rect x="20" y="28" width="428" height="14" rx="7" fill="#f4f2f8" />
      <rect x="34" y="42" width="398" height="22" fill="#ffc814" />
      <path d="M34 64h398l24 60H34z" fill="#2b2145" />
      {/* People */}
      {PASSENGERS.map(({ box, art }) => (
        <Fragment key={box}>{art}</Fragment>
      ))}
      <path d="M368 66h58l22 58h-80z" fill="#bfe8f2" />
      <g>
        <path d="M374 124q2-20 24-20t26 20z" fill="#4d5a2b" />
        <circle cx="400" cy="90" r="16" fill="#d79c6f" />
        <path
          d="M383 90q-3-22 17-23 18 0 17 16-10-6-22-4-6 2-6 11z"
          fill="#17122b"
        />
        <circle
          cx="401"
          cy="91"
          r="5.5"
          fill="none"
          stroke="#17122b"
          strokeWidth="2.4"
        />
        <circle
          cx="413"
          cy="91"
          r="4.6"
          fill="none"
          stroke="#17122b"
          strokeWidth="2.4"
        />
      </g>
      <g fill="#f4f2f8">
        <rect x="34" y="64" width="8" height="60" />
        <rect x="102" y="64" width="7" height="60" />
        <rect x="168" y="64" width="7" height="60" />
        <rect x="240" y="64" width="7" height="60" />
        <rect x="300" y="64" width="7" height="60" />
        <rect x="360" y="64" width="9" height="60" />
      </g>
      {/* Frame and engine */}
      <path d="M24 188h568v12H24z" fill="#5d6878" />
      <path d="M118 200h32M462 200h32" stroke="#5d6878" strokeWidth="12" />
      <path d="M452 176H250" stroke="#8a95a5" strokeWidth="9" />
      <rect x="446" y="148" width="86" height="42" rx="4" fill="#8a95a5" />
      <rect x="454" y="136" width="70" height="15" rx="3" fill="#1746a8" />
      <path
        d="M462 160v20M476 160v20M490 160v20M504 160v20"
        stroke="#5d6878"
        strokeWidth="5"
      />
      <circle cx="544" cy="168" r="16" fill="#2b3441" />
      <circle cx="544" cy="168" r="6" fill="#dcd8e6" />
      {/* Body, signs and lights */}
      <path d="M26 122h414l116 8q28 2 31 26l3 42H26z" fill="#cf1f2c" />
      <path d="M26 158h562l1 10H26z" fill="#ffc814" />
      <path d="M26 171h564l1 8H26z" fill="#1746a8" />
      <path d="M26 182h565" stroke="#fff" strokeWidth="3" />
      <text
        x="196"
        y="149"
        fontFamily="Bungee"
        fontSize="22"
        fill="#fff"
        stroke="#1746a8"
        strokeWidth="5"
        paintOrder="stroke"
      >
        JED LEGASPO
      </text>
      <path d="M462 138h12m6 1h12m6 1h12" stroke="#8d0f1c" strokeWidth="12" />
      <rect x="24" y="130" width="9" height="20" fill="#ff7a1c" />
      <path
        d="M84 200a50 50 0 0 1 100 0zM428 200a50 50 0 0 1 100 0z"
        fill="#1746a8"
      />
      <text x="46" y="60" fontFamily="Yellowtail" fontSize="22" fill="#cf1f2c">
        Cebu City
      </text>
      <text x="246" y="59" fontFamily="Bungee" fontSize="15" fill="#1746a8">
        2021 to 2026
      </text>
      <path d="M584 142h16v54h-14z" fill="#dcd8e6" />
      <path
        d="M588 150h10m-9 10h10m-9 10h10m-9 10h10"
        stroke="#8d86a0"
        strokeWidth="3"
      />
      <circle
        cx="574"
        cy="150"
        r="11"
        fill="#fff3b0"
        stroke="#dcd8e6"
        strokeWidth="5"
      />
      <path d="M540 128V84" stroke="#dcd8e6" strokeWidth="3" />
      <path d="M540 84l24 8-24 9z" fill="#ffc814" />
      {/* Bumpers and wheels */}
      <rect x="556" y="190" width="58" height="13" rx="6" fill="#dcd8e6" />
      <rect x="8" y="190" width="42" height="11" rx="5" fill="#dcd8e6" />
      <g className="wheel">
        <circle cx="134" cy="208" r="36" fill="#17122b" />
        <circle cx="134" cy="208" r="18" fill="#dcd8e6" />
        <path d="M134 192v32M118 208h32" stroke="#8d86a0" strokeWidth="6" />
      </g>
      <g className="wheel">
        <circle cx="478" cy="208" r="36" fill="#17122b" />
        <circle cx="478" cy="208" r="18" fill="#dcd8e6" />
        <path d="M478 192v32M462 208h32" stroke="#8d86a0" strokeWidth="6" />
      </g>
    </svg>
  );
}
