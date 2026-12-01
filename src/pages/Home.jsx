
import { useState } from "react";
import { Link } from "react-router-dom";

/* =========================
   HOMEPAGE FEATURES
========================= */

const features = [
  {
    icon: "📄",
    title: "Previous Year Papers",
    description:
      "Find semester-wise question papers and prepare confidently for your exams.",
    link: "/papers",
    color: "bg-blue-100 dark:bg-blue-500/15",
    iconColor: "text-blue-600 dark:text-blue-400",
  },
  {
    icon: "📚",
    title: "Study Notes",
    description:
      "Access useful notes and study materials for your subjects.",
    link: "/notes",
    color: "bg-purple-100 dark:bg-purple-500/15",
    iconColor: "text-purple-600 dark:text-purple-400",
  },
  {
    icon: "📢",
    title: "AKTU Updates",
    description:
      "Stay informed about university notices and important exam updates.",
    link: "/updates",
    color: "bg-orange-100 dark:bg-orange-500/15",
    iconColor: "text-orange-600 dark:text-orange-400",
  },
  {
    icon: "🤝",
    title: "Share Resources",
    description:
      "Help fellow students by sharing useful academic resources.",
    link: "/upload",
    color: "bg-green-100 dark:bg-green-500/15",
    iconColor: "text-green-600 dark:text-green-400",
  },
];

/* =========================
   HERO ILLUSTRATION
========================= */

function HeroIllustration() {
  return (
    <svg
      viewBox="0 0 560 460"
      xmlns="http://www.w3.org/2000/svg"
      className="h-auto w-full"
      role="img"
      aria-label="Student studying with books and a laptop"
      focusable="false"
    >
      {/* Background */}
      <circle cx="280" cy="230" r="190" fill="#DBEAFE" />
      <circle
        cx="280"
        cy="230"
        r="155"
        fill="#BFDBFE"
        opacity="0.6"
      />

      {/* Decorations */}
      <circle cx="95" cy="125" r="12" fill="#60A5FA" />
      <circle cx="455" cy="170" r="18" fill="#818CF8" />
      <circle cx="430" cy="340" r="9" fill="#2563EB" />

      <path
        d="M95 205 L110 190 L125 205 L110 220 Z"
        fill="#F59E0B"
      />

      <path
        d="M430 90 L440 70 L450 90 L470 100 L450 110 L440 130 L430 110 L410 100 Z"
        fill="#60A5FA"
      />

      {/* Desk */}
      <rect
        x="95"
        y="345"
        width="370"
        height="18"
        rx="9"
        fill="#1E40AF"
      />

      <rect
        x="125"
        y="363"
        width="14"
        height="75"
        rx="7"
        fill="#1E3A8A"
      />

      <rect
        x="420"
        y="363"
        width="14"
        height="75"
        rx="7"
        fill="#1E3A8A"
      />

      {/* Books */}
      <rect
        x="110"
        y="300"
        width="75"
        height="45"
        rx="5"
        fill="#F97316"
      />

      <rect
        x="115"
        y="305"
        width="65"
        height="8"
        rx="3"
        fill="#FDBA74"
      />

      <rect
        x="120"
        y="265"
        width="70"
        height="35"
        rx="5"
        fill="#2563EB"
      />

      <rect
        x="125"
        y="270"
        width="60"
        height="7"
        rx="3"
        fill="#93C5FD"
      />

      <rect
        x="105"
        y="235"
        width="85"
        height="30"
        rx="5"
        fill="#7C3AED"
      />

      <rect
        x="112"
        y="240"
        width="70"
        height="6"
        rx="3"
        fill="#C4B5FD"
      />

      {/* Student body */}
      <path
        d="M215 235 Q280 200 345 235 L375 345 L185 345 Z"
        fill="#2563EB"
      />

      {/* Neck */}
      <rect
        x="255"
        y="190"
        width="50"
        height="55"
        rx="20"
        fill="#F3C7A5"
      />

      {/* Face */}
      <ellipse
        cx="280"
        cy="145"
        rx="75"
        ry="85"
        fill="#F3C7A5"
      />

      {/* Hair */}
      <path
        d="M205 150
           Q190 75 260 55
           Q330 45 355 110
           L350 155
           Q330 120 310 105
           Q280 130 230 110
           L220 165 Z"
        fill="#1F2937"
      />

      <path
        d="M205 130 Q190 180 225 210 L235 175 L225 125 Z"
        fill="#1F2937"
      />

      {/* Eyes */}
      <ellipse
        cx="252"
        cy="150"
        rx="6"
        ry="8"
        fill="#1F2937"
      />

      <ellipse
        cx="308"
        cy="150"
        rx="6"
        ry="8"
        fill="#1F2937"
      />

      {/* Smile */}
      <path
        d="M260 180 Q280 195 300 180"
        stroke="#9A3412"
        strokeWidth="4"
        fill="none"
        strokeLinecap="round"
      />

      {/* Laptop */}
      <rect
        x="230"
        y="275"
        width="150"
        height="85"
        rx="10"
        fill="#334155"
      />

      <rect
        x="238"
        y="283"
        width="134"
        height="68"
        rx="5"
        fill="#EFF6FF"
      />

      {/* Laptop screen content */}
      <rect
        x="250"
        y="295"
        width="65"
        height="8"
        rx="4"
        fill="#2563EB"
      />

      <rect
        x="250"
        y="310"
        width="100"
        height="6"
        rx="3"
        fill="#93C5FD"
      />

      <rect
        x="250"
        y="322"
        width="85"
        height="6"
        rx="3"
        fill="#93C5FD"
      />

      <rect
        x="250"
        y="334"
        width="50"
        height="6"
        rx="3"
        fill="#93C5FD"
      />

      {/* Laptop base */}
      <path
        d="M215 360 H395 L415 375 H195 Z"
        fill="#64748B"
      />

      {/* Student arms */}
      <path
        d="M220 245 Q200 275 235 305"
        stroke="#F3C7A5"
        strokeWidth="25"
        fill="none"
        strokeLinecap="round"
      />

      <path
        d="M340 245 Q365 270 350 305"
        stroke="#F3C7A5"
        strokeWidth="25"
        fill="none"
        strokeLinecap="round"
      />

      {/* Floating paper */}
      <g transform="rotate(12 420 260)">
        <rect
          x="390"
          y="220"
          width="65"
          height="80"
          rx="8"
          fill="white"
        />

        <rect
          x="405"
          y="235"
          width="35"
          height="6"
          rx="3"
          fill="#60A5FA"
        />

        <rect
          x="403"
          y="250"
          width="40"
          height="5"
          rx="3"
          fill="#BFDBFE"
        />

        <rect
          x="400"
          y="263"
          width="30"
          height="5"
          rx="3"
          fill="#BFDBFE"
        />
      </g>
    </svg>
  );
}

/* =========================
   FEATURE CARD
========================= */

function FeatureCard({ feature }) {
  return (
    <Link
      to={feature.link}
      className="group flex h-full flex-col rounded-3xl border border-slate-200/80 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-blue-300 hover:shadow-xl hover:shadow-blue-900/5 dark:border-slate-700 dark:bg-slate-900 dark:hover:border-blue-500"
    >
      <div
        className={`flex h-14 w-14 items-center justify-center rounded-2xl text-3xl ${feature.color} ${feature.iconColor} transition-transform duration-300 group-hover:scale-110`}
      >
        {feature.icon}
      </div>

      <h3 className="mt-6 text-xl font-bold text-slate-800 dark:text-white">
        {feature.title}
      </h3>

      <p className="mt-3 flex-1 leading-7 text-slate-600 dark:text-slate-400">
        {feature.description}
      </p>

      <div className="mt-6 flex items-center gap-2 font-semibold text-blue-600 dark:text-blue-400">
        Explore
        <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">
          →
        </span>
      </div>
    </Link>
  );
}

/* =========================
   HOMEPAGE
========================= */

function Home() {
  const [search, setSearch] = useState("");

  const filteredFeatures = features.filter((feature) => {
    const searchText =
      `${feature.title} ${feature.description}`.toLowerCase();

    return searchText.includes(search.toLowerCase().trim());
  });

  return (
    <main className="min-h-screen overflow-hidden bg-slate-50 text-slate-900 transition-colors duration-300 dark:bg-slate-950 dark:text-slate-100">

      {/* =========================
          HERO SECTION
      ========================= */}

      <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-indigo-50 dark:from-slate-950 dark:via-slate-900 dark:to-indigo-950/40">

        {/* Background decoration */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-blue-200/30 blur-3xl dark:bg-blue-500/10"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-indigo-200/30 blur-3xl dark:bg-indigo-500/10"
        />

        <div className="relative mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">

          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">

            {/* Left content */}
            <div className="max-w-2xl">

              <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-100/80 px-4 py-2 text-sm font-semibold text-blue-700 dark:border-blue-500/20 dark:bg-blue-500/10 dark:text-blue-300">
                <span className="h-2 w-2 rounded-full bg-blue-600 dark:bg-blue-400" />
                Your Academic Companion
              </div>

              <h1 className="mt-7 text-4xl font-black leading-tight tracking-tight text-slate-900 sm:text-5xl lg:text-6xl dark:text-white">
                Everything an{" "}
                <span className="text-cyan-600 dark:text-cyan-300 font-bold">
                  AKTU Student
                </span>{" "}
                Needs in One Place.
              </h1>

              <p className="mt-6 max-w-xl text-base leading-8 text-slate-600 sm:text-lg dark:text-slate-400">
                Previous year papers, study notes, syllabus and
                academic resources — all organized to make your
                university journey easier.
              </p>

              {/* Buttons */}
              <div className="mt-9 flex flex-col gap-4 sm:flex-row">

                <Link
                  to="/papers"
                  className="inline-flex items-center justify-center gap-3 rounded-xl bg-blue-600 px-7 py-4 font-semibold text-white shadow-lg shadow-blue-600/20 transition-all duration-300 hover:-translate-y-1 hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-300 dark:focus:ring-blue-900"
                >
                  Explore Papers
                  <span>→</span>
                </Link>

                <Link
                  to="/upload"
                  className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-7 py-4 font-semibold text-slate-700 transition-all duration-300 hover:-translate-y-1 hover:border-blue-500 hover:text-blue-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-blue-500 dark:hover:text-blue-400"
                >
                  Share Resources
                </Link>

              </div>

              {/* Trust points */}
              <div className="mt-9 flex flex-wrap gap-x-6 gap-y-3 text-sm text-slate-500 dark:text-slate-400">
                <span>✓ Free academic resources</span>
                <span>✓ Semester-wise organization</span>
                <span>✓ Student-focused platform</span>
              </div>

            </div>

            {/* Right illustration */}
            <div className="relative mx-auto w-full max-w-xl">

              <div
                aria-hidden="true"
                className="absolute inset-10 rounded-full bg-blue-300/30 blur-3xl dark:bg-blue-500/10"
              />

              <div className="relative rounded-[2rem] border border-white/80 bg-white/70 p-4 shadow-2xl shadow-blue-900/10 backdrop-blur sm:p-6 dark:border-slate-700/70 dark:bg-slate-900/60 dark:shadow-black/20">

                <HeroIllustration />

                {/* Floating information card */}
                <div className="absolute bottom-5 left-5 rounded-2xl border border-slate-100 bg-white p-3 shadow-xl sm:bottom-8 sm:left-8 sm:p-4 dark:border-slate-700 dark:bg-slate-800">

                  <div className="flex items-center gap-3">

                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-100 text-xl dark:bg-blue-500/15">
                      📘
                    </div>

                    <div>
                      <p className="font-bold text-slate-800 dark:text-white">
                        Study Smarter
                      </p>

                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        Prepare with confidence
                      </p>
                    </div>

                  </div>

                </div>

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* =========================
          HIGHLIGHTS
      ========================= */}

      <section className="relative z-10 mx-auto -mt-5 max-w-7xl px-5 sm:px-8">

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">

          {/* Highlight 1 */}
          <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-lg shadow-slate-900/5 transition-transform duration-300 hover:-translate-y-1 dark:border-slate-700 dark:bg-slate-900">

            <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
              Organized Learning
            </p>

            <h2 className="mt-2 text-xl font-bold text-blue-600 dark:text-blue-400">
              Semester-wise
            </h2>

            <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-400">
              Find resources according to your semester and subject.
            </p>

          </div>

          {/* Highlight 2 */}
          <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-lg shadow-slate-900/5 transition-transform duration-300 hover:-translate-y-1 dark:border-slate-700 dark:bg-slate-900">

            <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
              Accessible to Students
            </p>

            <h2 className="mt-2 text-xl font-bold text-indigo-600 dark:text-indigo-400">
              Free Resources
            </h2>

            <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-400">
              Learn and prepare using freely accessible study material.
            </p>

          </div>

          {/* Highlight 3 */}
          <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-lg shadow-slate-900/5 transition-transform duration-300 hover:-translate-y-1 dark:border-slate-700 dark:bg-slate-900">

            <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
              Learn Together
            </p>

            <h2 className="mt-2 text-xl font-bold text-green-600 dark:text-green-400">
              Student Community
            </h2>

            <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-400">
              Help fellow students by sharing useful resources.
            </p>

          </div>

        </div>

      </section>

      {/* =========================
          FEATURES
      ========================= */}

      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-24">

        {/* Section heading */}
        <div className="mx-auto mb-12 max-w-3xl text-center">

          <span className="text-sm font-bold uppercase tracking-widest text-blue-600 dark:text-blue-400">
            Everything in one place
          </span>

          <h2 className="mt-4 text-3xl font-black tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            Your Academic Toolkit
          </h2>

          <p className="mt-5 text-base leading-8 text-slate-600 sm:text-lg dark:text-slate-400">
            From your first semester to your final year,
            find the resources you need to study better.
          </p>

        </div>

        {/* Search */}
        <div className="mx-auto mb-10 max-w-xl">

          <label
            htmlFor="feature-search"
            className="mb-3 block text-sm font-semibold text-slate-700 dark:text-slate-300"
          >
            Find a resource
          </label>

          <div className="relative">

            <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-xl text-slate-400">
              🔍
            </span>

            <input
              id="feature-search"
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search papers, notes, updates..."
              className="w-full rounded-2xl border border-slate-200 bg-white py-4 pl-12 pr-4 text-slate-800 outline-none transition-all duration-200 placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:focus:border-blue-400"
            />

          </div>

        </div>

        {/* Feature cards */}
        {filteredFeatures.length > 0 ? (

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">

            {filteredFeatures.map((feature) => (
              <FeatureCard
                key={feature.title}
                feature={feature}
              />
            ))}

          </div>

        ) : (

          <div className="rounded-2xl border border-slate-200 bg-white px-6 py-12 text-center dark:border-slate-700 dark:bg-slate-900">

            <div className="text-4xl">🔎</div>

            <h3 className="mt-4 text-xl font-bold text-slate-800 dark:text-white">
              No resources found
            </h3>

            <p className="mt-2 text-slate-600 dark:text-slate-400">
              Try searching with another keyword.
            </p>

            <button
              type="button"
              onClick={() => setSearch("")}
              className="mt-5 rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700"
            >
              Clear Search
            </button>

          </div>

        )}

      </section>

      {/* =========================
          CALL TO ACTION
      ========================= */}

      <section className="px-5 pb-20 sm:px-8">

        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-gradient-to-r from-blue-700 to-indigo-700 px-6 py-14 text-center text-white sm:px-14 sm:py-16">

          {/* Decorations */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-white/10"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-20 h-64 w-64 rounded-full bg-white/10"
          />

          <div className="relative">

            <h2 className="text-3xl font-black sm:text-4xl">
              Make Your Semester Easier
            </h2>

            <p className="mx-auto mt-5 max-w-2xl leading-7 text-blue-100">
              Start exploring academic resources and prepare
              for your exams with AKTU Helper.
            </p>

            <Link
              to="/papers"
              className="mt-8 inline-flex items-center gap-3 rounded-xl bg-white px-7 py-4 font-bold text-blue-700 transition-all duration-300 hover:-translate-y-1 hover:bg-blue-50 focus:outline-none focus:ring-4 focus:ring-white/30"
            >
              Find Question Papers
              <span>→</span>
            </Link>

          </div>

        </div>

      </section>

      {/* =========================
          FOOTER
      ========================= */}

      {/* <footer className="border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">

        <div className="mx-auto max-w-7xl px-5 py-10 text-center sm:px-8">

          <h3 className="text-2xl font-black text-slate-800 dark:text-white">
            AKTU{" "}
            <span className="text-blue-600 dark:text-blue-400">
              Helper
            </span>
          </h3>

          <p className="mt-3 text-slate-600 dark:text-slate-400">
            Crafted with ❤️ by{" "}
            <strong className="text-slate-800 dark:text-slate-200">
              Tushar Sharma
            </strong>
          </p>

          <div className="mt-5 flex flex-wrap justify-center gap-5 text-sm text-slate-500 dark:text-slate-400">

            <Link
              to="/papers"
              className="transition hover:text-blue-600 dark:hover:text-blue-400"
            >
              Question Papers
            </Link>

            <Link
              to="/notes"
              className="transition hover:text-blue-600 dark:hover:text-blue-400"
            >
              Study Notes
            </Link>

            <Link
              to="/updates"
              className="transition hover:text-blue-600 dark:hover:text-blue-400"
            >
              Updates
            </Link>

          </div>

          <p className="mt-6 text-sm text-slate-500 dark:text-slate-500">
            © {new Date().getFullYear()} AKTU Helper. All rights reserved.
          </p>

        </div>

      </footer> */}

    </main>
  );
}

export default Home;
