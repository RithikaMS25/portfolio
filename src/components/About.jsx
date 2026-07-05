import { motion } from 'framer-motion';
import {
  GraduationCap,
  MapPin,
  Sparkles,
  Target,
  ArrowUpRight,
} from 'lucide-react';


const EDUCATION = [
  {
    icon: GraduationCap,
    title: 'B.Tech, Artificial Intelligence & Data Science',
    sub: 'Dr. NGP Institute of Technology, Coimbatore',
    meta: '2023 — 2027',
  },
  {
    icon: Sparkles,
    title: 'Academic Performance',
    sub: 'CGPA: 8.43 / 10 through 5th semester',
    meta: 'Consistent Performance',
  },
  {
    icon: Target,
    title: 'Professional Direction',
    sub: 'Building intelligent, scalable products across AI, data, backend systems, and modern interfaces.',
    meta: 'AI · Data · Full Stack',
  },
];


function fadeUp(delay = 0) {
  return {
    initial: {
      opacity: 0,
      y: 18,
    },

    whileInView: {
      opacity: 1,
      y: 0,
    },

    viewport: {
      once: true,
      margin: '-80px',
    },

    transition: {
      duration: 0.6,
      delay,
      ease: [0.16, 1, 0.3, 1],
    },
  };
}


export default function About() {
  return (
    <section
      id="about"
      className="
        relative
        overflow-hidden
        bg-paper
        px-6
        py-24
        md:px-12
        md:py-28
      "
    >

      {/* BACKGROUND GRID */}

      <div
        className="
          grid-texture-light
          pointer-events-none
          absolute
          inset-0
          opacity-60
        "
        aria-hidden="true"
      />


      {/* MAIN CONTAINER */}

      <div className="relative mx-auto max-w-5xl">


        {/* SECTION LABEL */}

        <motion.div
          {...fadeUp()}
          className="
            mb-10
            flex
            items-center
            gap-3
          "
        >
          <span className="h-px w-10 bg-ink-950/25" />

          <span
            className="
              font-mono
              text-[11px]
              uppercase
              tracking-wideish
              text-ink-950/45
            "
          >
            02 · Profile
          </span>
        </motion.div>


        {/* TITLE */}

        <motion.h2
          {...fadeUp(0.05)}
          className="
            mb-10
            font-display
            text-4xl
            font-semibold
            tracking-tightest
            text-ink-950
            md:text-6xl
          "
        >
          About me
        </motion.h2>


        {/* ABOUT CONTENT */}

        <div
          className="
            grid
            grid-cols-1
            gap-5
            lg:grid-cols-[1.65fr_0.75fr]
          "
        >


          {/* LEFT — PROFESSIONAL INTRODUCTION */}

          <motion.div
            {...fadeUp(0.1)}
            className="
              group
              relative
              overflow-hidden
              rounded-3xl
              border
              border-ink-950/[0.08]
              bg-ivory
              p-7
              shadow-[0_1px_2px_rgba(14,15,17,0.04)]
              md:p-9
            "
          >

            {/* TOP ACCENT */}

            <span
              className="
                absolute
                left-0
                top-0
                h-1
                w-full
                origin-left
                bg-gradient-to-r
                from-rust
                via-gold
                to-transparent
              "
            />


            <p
              className="
                font-body
                text-[17px]
                font-medium
                leading-[1.8]
                text-ink-950/80
                md:text-lg
              "
            >
              I’m an Artificial Intelligence and Data Science engineer
              focused on building intelligent, practical, and scalable
              software solutions. My work combines AI, machine learning,
              data-driven systems, and full-stack development to transform
              real-world problems into functional products.
            </p>


            <p
              className="
                mt-5
                font-body
                text-[15px]
                leading-[1.8]
                text-ink-950/60
                md:text-base
              "
            >
              I work across the development lifecycle—from understanding
              requirements and designing solutions to building backend
              systems, integrating intelligent capabilities, and developing
              clean, user-focused interfaces.
            </p>


            {/* SPECIALIZATION TAG */}

            <div
              className="
                mt-7
                inline-flex
                items-center
                gap-3
                rounded-full
                border
                border-rust/20
                bg-rust/[0.04]
                px-5
                py-3
              "
            >
              <span
                className="
                  h-2
                  w-2
                  rounded-full
                  bg-rust
                  shadow-[0_0_10px_rgba(230,126,34,0.5)]
                "
              />

              <span
                className="
                  font-mono
                  text-[10px]
                  uppercase
                  tracking-wideish
                  text-ink-950/60
                "
              >
                AI · Data · Full-Stack Engineering
              </span>
            </div>

          </motion.div>


          {/* RIGHT — QUICK PROFILE */}

          <motion.div
            {...fadeUp(0.16)}
            className="
              relative
              overflow-hidden
              rounded-3xl
              bg-ink-950
              p-7
              text-ivory
              md:p-8
            "
          >

            {/* DECORATIVE GLOW */}

            <div
              className="
                pointer-events-none
                absolute
                -right-16
                -top-16
                h-40
                w-40
                rounded-full
                bg-rust/10
                blur-3xl
              "
            />


            <div className="relative">

              <p
                className="
                  mb-7
                  font-mono
                  text-[10px]
                  uppercase
                  tracking-wideish
                  text-gold
                "
              >
                Quick Profile
              </p>


              <div className="space-y-5">


                {/* LOCATION */}

                <div>
                  <div className="mb-1 flex items-center gap-2">
                    <MapPin
                      size={12}
                      className="text-rust"
                    />

                    <p
                      className="
                        font-mono
                        text-[9px]
                        uppercase
                        tracking-wideish
                        text-ivory/35
                      "
                    >
                      Location
                    </p>
                  </div>

                  <p className="font-body text-sm font-medium">
                    Coimbatore, India
                  </p>
                </div>


                <div className="h-px bg-white/[0.08]" />


                {/* DEGREE */}

                <div>
                  <p
                    className="
                      mb-1
                      font-mono
                      text-[9px]
                      uppercase
                      tracking-wideish
                      text-ivory/35
                    "
                  >
                    Degree
                  </p>

                  <p
                    className="
                      font-body
                      text-sm
                      font-medium
                      leading-relaxed
                    "
                  >
                    B.Tech — AI & Data Science
                  </p>
                </div>


                <div className="h-px bg-white/[0.08]" />


                {/* GRADUATION */}

                <div>
                  <p
                    className="
                      mb-1
                      font-mono
                      text-[9px]
                      uppercase
                      tracking-wideish
                      text-ivory/35
                    "
                  >
                    Graduation
                  </p>

                  <p className="font-body text-sm font-medium">
                    2027
                  </p>
                </div>


                <div className="h-px bg-white/[0.08]" />


                {/* ROLE */}

                <div>
                  <p
                    className="
                      mb-1
                      font-mono
                      text-[9px]
                      uppercase
                      tracking-wideish
                      text-ivory/35
                    "
                  >
                    Focus
                  </p>

                  <p
                    className="
                      font-body
                      text-sm
                      font-medium
                      leading-relaxed
                    "
                  >
                    AI Engineering & Full-Stack Development
                  </p>
                </div>

              </div>
            </div>

          </motion.div>

        </div>


        {/* EDUCATION SECTION */}

        <motion.div
          {...fadeUp(0.15)}
          className="mt-16"
        >

          <div
            className="
              mb-6
              flex
              items-center
              gap-2
              text-ink-950/45
            "
          >
            <GraduationCap size={14} />

            <span
              className="
                font-mono
                text-[11px]
                uppercase
                tracking-wideish
              "
            >
              Education & Direction
            </span>
          </div>


          <div
            className="
              grid
              grid-cols-1
              gap-4
              md:grid-cols-3
            "
          >

            {EDUCATION.map((item, i) => (

              <motion.div
                key={item.title}
                {...fadeUp(0.2 + i * 0.06)}
                className="
                  group
                  relative
                  overflow-hidden
                  rounded-3xl
                  border
                  border-white/[0.06]
                  bg-ink-950
                  p-6
                  text-ivory
                  shadow-[0_1px_2px_rgba(0,0,0,0.2)]
                  transition-all
                  duration-300
                  hover:-translate-y-[3px]
                  hover:shadow-[0_20px_44px_-24px_rgba(0,0,0,0.55)]
                "
              >

                <div
                  className="
                    mb-5
                    flex
                    items-center
                    justify-between
                  "
                >
                  <item.icon
                    size={19}
                    className="
                      text-gold
                      transition-transform
                      duration-300
                      group-hover:-rotate-6
                    "
                  />

                  <ArrowUpRight
                    size={14}
                    className="
                      text-ivory/20
                      transition-all
                      duration-300
                      group-hover:-translate-y-1
                      group-hover:translate-x-1
                      group-hover:text-rust
                    "
                  />
                </div>


                <p
                  className="
                    mb-2
                    font-body
                    text-[15px]
                    font-semibold
                    leading-snug
                  "
                >
                  {item.title}
                </p>


                <p
                  className="
                    mb-5
                    font-body
                    text-sm
                    leading-relaxed
                    text-ivory/50
                  "
                >
                  {item.sub}
                </p>


                <p
                  className="
                    font-mono
                    text-[9px]
                    uppercase
                    tracking-wideish
                    text-sage
                  "
                >
                  {item.meta}
                </p>

              </motion.div>

            ))}

          </div>

        </motion.div>

      </div>
    </section>
  );
}