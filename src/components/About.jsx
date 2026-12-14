
import React from "react";

import {
  Layers3,
  Code2,
  Gauge,
  Workflow,
  Accessibility,
  GitBranch,
  Globe2,
  ArrowUpRight,
} from "lucide-react";

const expertise = [
  {
    icon: Layers3,
    title: "Frontend Architecture",
    description:
      "Designing scalable application architectures, modular component systems, and reusable frontend solutions with a focus on maintainability and long-term growth.",
  },
  {
    icon: Code2,
    title: "Application Development",
    description:
      "Building modern, production-ready web applications using React, Next.js, TypeScript, and contemporary frontend engineering practices.",
  },
  {
    icon: Gauge,
    title: "Performance Engineering",
    description:
      "Optimizing application performance through efficient rendering, code splitting, lazy loading, and strategic resource management.",
  },
  {
    icon: Workflow,
    title: "State Management & API Integration",
    description:
      "Developing reliable data-driven interfaces through structured state management, asynchronous workflows, and seamless API integration.",
  },
  {
    icon: Accessibility,
    title: "Design Systems & Accessibility",
    description:
      "Creating consistent, accessible, and responsive user interfaces through reusable components and thoughtful interaction design.",
  },
  {
    icon: GitBranch,
    title: "Engineering Excellence",
    description:
      "Applying clean code principles, version control, code reviews, and structured development practices to deliver reliable software.",
  },
];

const profile = [
  {
    label: "Specialization",
    value: "Frontend Engineering & Architecture",
  },
  {
    label: "Core Technologies",
    value: "React.js, Next.js & TypeScript",
  },
  {
    label: "Founder",
    value: (
      <a
        href="https://www.houseofvalerine.com.np/"
        target="_blank"
        rel="noopener noreferrer"
        className="
          group inline-flex items-center gap-2
          font-medium text-indigo-300
          transition-colors duration-300
          hover:text-white hover:underline
          underline-offset-4
          focus-visible:outline
          focus-visible:outline-2
          focus-visible:outline-offset-4
          focus-visible:outline-indigo-300
        "
      >
        House of Valerine

        <ArrowUpRight
          size={15}
          strokeWidth={1.8}
          aria-hidden="true"
          className="
            shrink-0 transition-transform duration-300
            group-hover:-translate-y-0.5
            group-hover:translate-x-0.5
            motion-reduce:transform-none
          "
        />
      </a>
    ),
  },
  {
    label: "Engineering Focus",
    value: "Scalability, Performance & Maintainability",
  },
  {
    label: "Educational Background",
    value: "Computer Science & Information Technology",
  },
];

const ExpertiseCard = ({ icon: Icon, title, description }) => {
  return (
    <article
      className="
        group relative flex h-full flex-col
        overflow-hidden rounded-2xl
        border border-white/[0.08]
        bg-white/[0.025]
        p-6 sm:p-7
        transition-all duration-300
        hover:border-indigo-400/30
        hover:bg-white/[0.045]
        motion-reduce:transition-none
      "
    >
      <div className="mb-7 flex items-center justify-between">
        <div
          className="
            flex h-12 w-12 items-center justify-center
            rounded-xl
            border border-indigo-400/15
            bg-indigo-400/[0.07]
            text-indigo-300
            transition-colors duration-300
            group-hover:bg-indigo-400/[0.12]
          "
        >
          <Icon
            size={23}
            strokeWidth={1.6}
            aria-hidden="true"
          />
        </div>

        <ArrowUpRight
          size={18}
          strokeWidth={1.5}
          aria-hidden="true"
          className="
            text-slate-600
            transition-colors duration-300
            group-hover:text-indigo-300
          "
        />
      </div>

      <h4
        className="
          mb-3 text-lg font-semibold
          leading-snug tracking-tight
          text-slate-100
        "
      >
        {title}
      </h4>

      <p className="text-sm leading-7 text-slate-400">
        {description}
      </p>
    </article>
  );
};

const About = () => {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="
        relative isolate overflow-hidden
        bg-[#090B10]
        py-16 text-white
        sm:py-20 lg:py-24
      "
    >
      {/* Subtle Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div
          className="
            absolute -right-48 -top-48
            h-[550px] w-[550px]
            rounded-full bg-indigo-600/[0.07]
            blur-[150px]
          "
        />

        <div
          className="
            absolute -bottom-48 -left-48
            h-[500px] w-[500px]
            rounded-full bg-violet-600/[0.04]
            blur-[150px]
          "
        />

        <div
          className="
            absolute inset-0 opacity-[0.018]
            [background-image:linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)]
            [background-size:64px_64px]
          "
        />
      </div>

      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-14">

        {/* Professional Introduction */}
        <div
          className="
            grid items-start gap-10
            xl:grid-cols-[1.2fr_0.8fr]
            xl:gap-14
          "
        >
          <div>
            <p
              className="
                mb-5 text-sm font-medium
                tracking-wide text-indigo-300
              "
            >
              Eliza Pant — Senior Frontend Web Developer
            </p>

            <h2
              id="about-heading"
              className="
                max-w-3xl
                text-4xl font-semibold
                leading-[1.15]
                tracking-[-0.045em]
                text-slate-100
                sm:text-5xl lg:text-[54px]
              "
            >
              Engineering scalable,

              <span
                className="
                  mt-1 block
                  bg-gradient-to-r
                  from-indigo-300 via-violet-200
                  to-slate-300
                  bg-clip-text text-transparent
                "
              >
                high-performance web applications.
              </span>
            </h2>

            <div
              className="
                mt-8 max-w-2xl space-y-5
                text-[15px] leading-8
                text-slate-400
                sm:text-base
              "
            >
              <p>
                I am a Senior Frontend Web Developer specializing
                in modern frontend engineering, scalable application
                architecture, and the development of high-performance,
                user-centered digital products.
              </p>

              <p>
                My expertise lies in React, Next.js, TypeScript,
                and component-driven development, with a strong
                emphasis on code quality, application performance,
                accessibility, and maintainability.
              </p>

              <p>
                I approach development with an engineering-first
                mindset, translating complex business requirements
                into reliable, intuitive, and extensible frontend
                solutions that align with both technical and
                business objectives.
              </p>

              <p>
                My professional approach prioritizes architectural
                consistency, thoughtful technical decisions,
                collaborative development, and the continuous
                improvement of digital products throughout their
                lifecycle.
              </p>
            </div>
          </div>

          {/* Professional Profile Sidebar */}
          <aside
            aria-label="Professional profile"
            className="
              relative overflow-hidden
              rounded-2xl
              border border-white/[0.08]
              bg-white/[0.025]
              p-6 sm:p-8
            "
          >
            <div
              className="
                mb-8 flex items-center justify-between
                border-b border-white/[0.08]
                pb-6
              "
            >
              <div>
                <h3
                  className="
                    text-lg font-semibold
                    tracking-tight text-slate-100
                  "
                >
                  Professional Profile
                </h3>

                <p className="mt-1 text-xs text-slate-500">
                  Frontend Engineering
                </p>
              </div>

              <div
                className="
                  flex h-11 w-11 items-center justify-center
                  rounded-xl
                  border border-indigo-400/15
                  bg-indigo-400/[0.07]
                "
              >
                <Code2
                  size={22}
                  strokeWidth={1.6}
                  className="text-indigo-300"
                  aria-hidden="true"
                />
              </div>
            </div>

            <dl className="divide-y divide-white/[0.07]">
              {profile.map(({ label, value }) => (
                <div
                  key={label}
                  className="py-5 first:pt-0"
                >
                  <dt
                    className="
                      mb-2 text-[11px] font-medium
                      uppercase tracking-[0.15em]
                      text-slate-500
                    "
                  >
                    {label}
                  </dt>

                  <dd
                    className="
                      text-sm font-medium
                      leading-7 text-slate-200
                    "
                  >
                    {value}
                  </dd>
                </div>
              ))}
            </dl>

            {/* Location */}
            <div
              className="
                flex items-center gap-4
                border-t border-white/[0.08]
                pt-6
              "
            >
              <div
                className="
                  flex h-11 w-11 shrink-0
                  items-center justify-center
                  rounded-xl
                  border border-white/[0.08]
                  bg-white/[0.035]
                "
              >
                <Globe2
                  size={20}
                  strokeWidth={1.6}
                  className="text-indigo-300"
                  aria-hidden="true"
                />
              </div>

              <div>
                <p className="text-sm font-medium text-slate-100">
                  Based in Nepal
                </p>

                <p className="mt-1 text-xs leading-5 text-slate-400">
                  Open to international and remote opportunities
                </p>
              </div>
            </div>
          </aside>
        </div>

        {/* Engineering Expertise */}
        <div
          className="
            mt-16 border-t border-white/[0.08]
            pt-14 sm:mt-20 sm:pt-16
          "
        >
          <div className="mb-9 max-w-2xl">
            <p
              className="
                mb-3 text-xs font-medium
                uppercase tracking-[0.2em]
                text-indigo-300
              "
            >
              Technical Specialization
            </p>

            <h3
              className="
                text-3xl font-semibold
                tracking-[-0.035em]
                text-slate-100 sm:text-4xl
              "
            >
              Engineering Expertise
            </h3>

            <p
              className="
                mt-4 text-sm leading-7
                text-slate-400 sm:text-base
              "
            >
              Focused on building scalable frontend systems,
              delivering reliable applications, and maintaining
              high engineering standards across the development
              lifecycle.
            </p>
          </div>

          <div
            className="
              grid gap-4
              sm:grid-cols-2
              2xl:grid-cols-3
            "
          >
            {expertise.map((item) => (
              <ExpertiseCard
                key={item.title}
                {...item}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
