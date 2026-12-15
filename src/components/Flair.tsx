/**
 * The greeting slide's stationery — four objects from the binder's world
 * (stamp, paper clip, tape, sticky tab) scattered around the name.
 *
 * Why these and not abstract shapes: the site is paper, folders and a ring
 * binder, so the objects that belong on it are the things that hold paper
 * together. They are the landing's only decoration and they say what the rest
 * of the page already says.
 *
 * No JavaScript: the drift is a CSS loop and the entrance is a CSS delay, so
 * the objects behave the same with scripting off and cost no hydration. The
 * reduced-motion block leaves them standing still at full opacity, which is
 * also the resting state. Everything is `pointer-events: none` and sits behind
 * the greeting (z-index), so it can never intercept a click or a tap.
 *
 * The grain + gradient recipe is gsap.com's: a flat vector fill reads as a
 * material object once a neutral noise layer is multiplied over it at low
 * opacity. One `<defs>` serves all four objects by id, so the filter and the
 * gradients are declared once.
 */
export default function Flair() {
  return (
    <div aria-hidden="true" className="landing__flair">
      <svg className="landing__flair-defs" focusable="false" height="0" width="0">
        <defs>
          <filter height="100%" id="flair-grain" width="100%" x="0" y="0">
            <feTurbulence baseFrequency="0.9" numOctaves="3" stitchTiles="stitch" type="fractalNoise" />
            <feColorMatrix type="saturate" values="0" />
          </filter>

          <linearGradient id="flair-stamp" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0" stopColor="#c2532a" />
            <stop offset="1" stopColor="#b91c1c" />
          </linearGradient>
          <clipPath id="flair-clip-stamp">
            <circle cx="48" cy="48" r="44" />
          </clipPath>

          <linearGradient id="flair-tape" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#efe4c8" stopOpacity="0.95" />
            <stop offset="1" stopColor="#ddd0ae" stopOpacity="0.8" />
          </linearGradient>
          <clipPath id="flair-clip-tape">
            <path d="M0 0H116l4 5-4 5 4 5-4 5 4 5-4 5 4 5H0Z" />
          </clipPath>

          <linearGradient id="flair-tab" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0" stopColor="#f9ff8e" />
            <stop offset="1" stopColor="#e8ef6f" />
          </linearGradient>
          <clipPath id="flair-clip-tab">
            <path d="M6 2h40l14 14v42a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V6a4 4 0 0 1 4-4Z" />
          </clipPath>
        </defs>
      </svg>

      {/* Rubber stamp */}
      <span className="landing__flair-item landing__flair-item--stamp">
        <svg className="landing__flair-shape" viewBox="0 0 96 96">
          <g clipPath="url(#flair-clip-stamp)">
            <rect fill="url(#flair-stamp)" height="96" width="96" />
            <rect fill="#fff" filter="url(#flair-grain)" height="96" opacity="0.18" style={{ mixBlendMode: "multiply" }} width="96" />
          </g>
          <circle cx="48" cy="48" fill="none" r="44" stroke="#fff" strokeDasharray="2 6" strokeOpacity="0.45" strokeWidth="3" />
          <circle cx="48" cy="48" fill="none" r="30" stroke="#fff" strokeOpacity="0.6" strokeWidth="2" />
          <path d="M48 32l4.2 11.8L64 48l-11.8 4.2L48 64l-4.2-11.8L32 48l11.8-4.2Z" fill="#fff" fillOpacity="0.85" />
        </svg>
      </span>

      {/* Paper clip */}
      <span className="landing__flair-item landing__flair-item--clip">
        <svg className="landing__flair-shape" viewBox="0 0 44 88">
          <path
            d="M16 22v36a6 6 0 0 1 12 0V16a5 5 0 0 0-10 0v48a3 3 0 0 1 6 0V26"
            fill="none"
            stroke="var(--ink-3)"
            strokeLinecap="round"
            strokeWidth="2.6"
          />
        </svg>
      </span>

      {/* Tape */}
      <span className="landing__flair-item landing__flair-item--tape">
        <svg className="landing__flair-shape" viewBox="0 0 120 40">
          <g clipPath="url(#flair-clip-tape)">
            <rect fill="url(#flair-tape)" height="40" width="120" />
            <rect fill="#fff" filter="url(#flair-grain)" height="40" opacity="0.14" style={{ mixBlendMode: "multiply" }} width="120" />
          </g>
          {/* A torn edge needs a drawn edge, or the tape reads as a smudge. */}
          <path
            d="M0 0H116l4 5-4 5 4 5-4 5 4 5-4 5 4 5H0Z"
            fill="none"
            stroke="#c3b28a"
            strokeOpacity="0.5"
            strokeWidth="1"
          />
        </svg>
      </span>

      {/* Sticky tab */}
      <span className="landing__flair-item landing__flair-item--tab">
        <svg className="landing__flair-shape" viewBox="0 0 64 64">
          <g clipPath="url(#flair-clip-tab)">
            <rect fill="url(#flair-tab)" height="64" width="64" />
            <rect fill="#fff" filter="url(#flair-grain)" height="64" opacity="0.16" style={{ mixBlendMode: "multiply" }} width="64" />
          </g>
          <path d="M46 2l14 14H46Z" fill="#cbd45f" />
        </svg>
      </span>
    </div>
  );
}
