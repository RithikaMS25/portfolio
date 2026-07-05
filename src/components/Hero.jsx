import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';

import {
  ArrowDown,
  ArrowUpRight,
  BrainCircuit,
  Code2,
  Download,
  Github,
  Linkedin,
  Mail,
  Rocket,
} from 'lucide-react';

import Navbar from './Navbar.jsx';
import WordReveal from './WordReveal.jsx';
import RotatingStatements from './RotatingStatements.jsx';
import { useMouseParallax } from '../hooks/useMouseParallax.js';
import PixelGirl from './PixelGirl.jsx';

const FOCUS_ITEMS = [
  {
    title: 'Building AI-Powered Solutions',
    icon: BrainCircuit,
  },
  {
    title: 'Solving Real-world Problems',
    icon: Code2,
  },
  {
    title: 'Creating Impact through Code',
    icon: Rocket,
  },
];


export default function Hero() {
  const heroRef = useRef(null);

  const parallaxRef = useMouseParallax(12);


  useEffect(() => {
    const ctx = gsap.context(() => {
      const timeline = gsap.timeline({
        defaults: {
          ease: 'power4.out',
        },
      });


      timeline
        .from('.hero-status', {
          y: 18,
          opacity: 0,
          duration: 0.65,
        })

        .from(
          '.hero-intro',
          {
            y: 18,
            opacity: 0,
            duration: 0.55,
          },
          '-=0.3'
        )

        .from(
          '.hero-role',
          {
            y: 18,
            opacity: 0,
            duration: 0.65,
          },
          '-=0.25'
        )

        
    }, heroRef);


    return () => ctx.revert();
  }, []);


  return (
    <section
      id="top"
      ref={(node) => {
        heroRef.current = node;
        parallaxRef.current = node;
      }}
      className="
        hero-section
        relative
        min-h-screen
        overflow-hidden
        bg-[#05060b]
        px-5
        text-white
        md:px-10
        lg:px-14
      "
    >

      {/* BACKGROUND GRID */}

      <div
        className="hero-grid absolute inset-0"
        aria-hidden="true"
      />


      {/* PURPLE GLOW */}

      <div
        className="
          hero-purple-glow
          pointer-events-none
          absolute
          -bottom-72
          -left-72
          h-[620px]
          w-[620px]
          rounded-full
        "
      />


      {/* ORANGE GLOW */}

      <div
        className="
          hero-orange-glow
          pointer-events-none
          absolute
          -bottom-79
          -right-79
          h-[720px]
          w-[720px]
          rounded-full
        "
      />


      {/* ANIMATED CIRCUIT LINES */}

      <CircuitBackground />


      {/* NAVBAR */}

      <Navbar />


      {/* LEFT SOCIAL BAR */}

      <motion.aside
        initial={{
          x: -24,
          opacity: 0,
        }}
        animate={{
          x: 0,
          opacity: 1,
        }}
        transition={{
          duration: 0.75,
          delay: 0.65,
        }}
        className="
          hero-social-rail
          absolute
          left-7
          top-1/2
          z-20
          hidden
          -translate-y-1/2
          flex-col
          overflow-hidden
          rounded-2xl
          border
          border-white/10
          bg-white/[0.025]
          backdrop-blur-md
          xl:flex
        "
      >

        <SocialLink
          href="#"
          label="GitHub"
        >
          <Github size={20} />
        </SocialLink>


        <SocialLink
          href="#"
          label="LinkedIn"
        >
          <Linkedin size={20} />
        </SocialLink>


        <SocialLink
          href="mailto:yourmail@example.com"
          label="Email"
        >
          <Mail size={20} />
        </SocialLink>


        <SocialLink
          href="/resume.pdf"
          label="Resume"
        >
          <Download size={20} />
        </SocialLink>

      </motion.aside>


      {/* RIGHT CURRENT FOCUS PANEL */}

      <motion.aside
        initial={{
          x: 24,
          opacity: 0,
        }}
        animate={{
          x: 0,
          opacity: 1,
        }}
        transition={{
          duration: 0.75,
          delay: 0.75,
        }}
        className="
          hero-focus-panel
          absolute
          right-7
          top-1/2
          z-20
          hidden
          w-[238px]
          -translate-y-1/2
          overflow-hidden
          rounded-2xl
          border
          border-white/10
          bg-[#090a13]/80
          backdrop-blur-xl
          2xl:block
        "
      >

        {/* PANEL HEADER */}

        <div
          className="
            flex
            items-center
            justify-between
            border-b
            border-white/10
            px-5
            py-4
          "
        >

          <span
            className="
              font-mono
              text-[11px]
              uppercase
              tracking-[.16em]
              text-white/45
            "
          >
            // Current Focus
          </span>


          <span
            className="
              h-2
              w-2
              rounded-full
              bg-green-400
              shadow-[0_0_12px_rgba(74,222,128,.8)]
            "
          />

        </div>


        {/* FOCUS ITEMS */}

        <div className="p-3">

          {FOCUS_ITEMS.map(
            ({
              title,
              icon: Icon,
            }) => (

              <div
                key={title}
                className="
                  group
                  flex
                  items-center
                  gap-4
                  rounded-xl
                  px-3
                  py-3.5
                  transition-colors
                  hover:bg-white/[.04]
                "
              >

                <div
                  className="
                    flex
                    h-10
                    w-10
                    shrink-0
                    items-center
                    justify-center
                    rounded-lg
                    bg-purple-500/10
                    text-purple-400
                    transition-transform
                    group-hover:scale-110
                  "
                >
                  <Icon size={20} />
                </div>


                <span
                  className="
                    text-sm
                    leading-relaxed
                    text-white/70
                  "
                >
                  {title}
                </span>

              </div>

            )
          )}

        </div>

      </motion.aside>


      {/* MAIN HERO CONTENT */}

      <main
        className="
          hero-main
          relative
          z-10
          mx-auto
          flex
          min-h-screen
          max-w-[1180px]
          flex-col
          items-center
          justify-center
          text-center
        "
      >

        {/* AVAILABLE STATUS */}

        <div
          className="
            hero-status
            inline-flex
            items-center
            gap-3
            rounded-full
            border
            border-white/20
            bg-[#090a12]/65
            px-6
            py-3
            backdrop-blur-xl
          "
        >

          <span className="relative flex h-2.5 w-2.5">

            <span
              className="
                absolute
                inline-flex
                h-full
                w-full
                animate-ping
                rounded-full
                bg-green-400
                opacity-60
              "
            />

            <span
              className="
                relative
                inline-flex
                h-2.5
                w-2.5
                rounded-full
                bg-green-400
              "
            />

          </span>


          <span
            className="
              font-mono
              text-xs
              uppercase
              tracking-[.2em]
              text-white/85
            "
          >
            Available for opportunities
          </span>

        </div>


        {/* HI I'M */}

        <div
          className="
            hero-intro
            mt-6
            flex
            items-center
            justify-center
            gap-5
          "
        >

          <span
            className="
              hidden
              h-px
              w-24
              bg-gradient-to-r
              from-transparent
              to-purple-500
              sm:block
            "
          />


          <span
            className="
              font-display
              text-2xl
              font-medium
              text-white/90
              md:text-3xl
            "
          >
            Hi, I’m
          </span>


          <span
            className="
              hidden
              h-px
              w-24
              bg-gradient-to-l
              from-transparent
              to-orange-500
              sm:block
            "
          />

        </div>


        {/* NAME */}

        <motion.h1
  initial={{ opacity: 0, y: 35 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{
    duration: 0.8,
    delay: 0.35,
    ease: [0.22, 1, 0.36, 1],
  }}
  className="
    hero-name
    mt-3
    font-display
    text-[clamp(3rem,6vw,6.5rem)]
    font-bold
    uppercase
    leading-[.88]
    tracking-[-.055em]
    bg-gradient-to-r
    from-orange-600 
    via-Ornage-450
    to-orange-300
    bg-clip-text
    text-transparent
  "
>
  RITHIKA M S
</motion.h1>


        {/* ROLE */}

        <div className="hero-role mt-7">

          <h2
            className="
              font-body
              text-base
              font-medium
              tracking-[-.02em]
              text-white/80
              sm:text-xl
              md:text-[1.65rem]
            "
          >
            Artificial Intelligence & Data Science Student
             · Full-Stack Developer
          </h2>


          <div
            className="
              mx-auto
              mt-7
              flex
              min-h-7
              max-w-xl
              items-center
              justify-center
            "
          >
            <RotatingStatements />
          </div>

        </div>


        {/* BUTTONS */}
{/* BUTTONS */}

<div
  className="
    hero-actions
    relative
    z-30
    mt-9
    flex
    flex-wrap
    items-center
    justify-center
    gap-4
  "
>
  {/* VIEW PROJECTS */}

  <a
    href="#projects"
    className="
      group
      inline-flex
      min-h-12
      items-center
      justify-center
      gap-2
      rounded-lg
      bg-gradient-to-r
      from-orange-600
      to-orange-400
      px-7
      py-3
      text-sm
      font-semibold
      text-white
      shadow-lg
      shadow-orange-500/20
      transition-all
      duration-300
      hover:-translate-y-1
      hover:shadow-orange-500/30
    "
  >
    View Projects

    <ArrowUpRight
      size={17}
      className="
        transition-transform
        duration-300
        group-hover:translate-x-1
        group-hover:-translate-y-1
      "
    />
  </a>


  {/* DOWNLOAD RESUME */}

  <a
    href={`${import.meta.env.BASE_URL}resume.pdf`}
    download="Resume.pdf"
    className="
      group
      inline-flex
      min-h-12
      items-center
      justify-center
      gap-2
      rounded-lg
      border
      border-purple-400/60
      bg-purple-500/10
      px-7
      py-3
      text-sm
      font-semibold
      text-white
      opacity-100
      visible
      transition-all
      duration-300
      hover:-translate-y-1
      hover:border-purple-400
      hover:bg-purple-500/20
    "
  >
    Download Resume

    <Download
      size={17}
      className="
        transition-transform
        duration-300
        group-hover:translate-y-1
      "
    />
  </a>
</div>

        {/* SCROLL */}

        <a
          href="#about"
          className="
            hero-scroll
            absolute
            bottom-5
            flex
            flex-col
            items-center
            gap-2
            text-white/45
            transition-colors
            hover:text-white/80
          "
        >

          <span
            className="
              font-mono
              text-[11px]
              uppercase
              tracking-[.4em]
            "
          >
            Scroll to explore
          </span>


          <span
            className="
              flex
              h-10
              w-7
              items-center
              justify-center
              rounded-full
              border
              border-purple-500/60
            "
          >

            <ArrowDown
              size={14}
              className="
                scroll-drop
                text-orange-400
              "
            />

          </span>

        </a>

      </main>
      <PixelGirl />

    </section>
  );
}



/* ============================
   SOCIAL LINK
============================ */

function SocialLink({
  href,
  label,
  children,
}) {
  return (

    <a
      href={href}
      aria-label={label}
      className="
        flex
        h-16
        w-16
        items-center
        justify-center
        border-b
        border-white/[.06]
        text-white/45
        transition-all
        last:border-b-0
        hover:bg-purple-500/10
        hover:text-purple-300
      "
    >
      {children}
    </a>

  );
}



/* ============================
   CIRCUIT BACKGROUND
============================ */

function CircuitBackground() {

  const nodes = [
    [130, 180],
    [190, 420],
    [240, 570],
    [320, 160],
    [1220, 80],
    [1390, 190],
    [1360, 620],
    [1320, 830],
    [220, 850],
    [1460, 880],
  ];


  return (

    <div
      className="
        pointer-events-none
        absolute
        inset-0
        overflow-hidden
      "
      aria-hidden="true"
    >

      <svg
        className="
          circuit-layer
          absolute
          inset-0
          h-full
          w-full
          opacity-80
        "
        viewBox="0 0 1600 1000"
        preserveAspectRatio="xMidYMid slice"
      >

        <defs>

          <linearGradient
            id="circuitGradient"
            x1="0"
            x2="1"
          >

            <stop
              offset="0%"
              stopColor="#7c3aed"
            />

            <stop
              offset="55%"
              stopColor="#a855f7"
            />

            <stop
              offset="100%"
              stopColor="#f97316"
            />

          </linearGradient>

        </defs>


        <g
          fill="none"
          stroke="url(#circuitGradient)"
          strokeWidth="1.15"
          strokeOpacity=".68"
        >

          <path
            className="circuit-path circuit-delay-1"
            d="M0 180 H130 V270"
          />

          <path
            className="circuit-path circuit-delay-2"
            d="M0 420 H190 L250 480 H330"
          />

          <path
            className="circuit-path circuit-delay-3"
            d="M90 100 H260 L320 160 H470"
          />

          <path
            className="circuit-path circuit-delay-2"
            d="M1100 80 H1220 L1280 20 H1600"
          />

          <path
            className="circuit-path circuit-delay-1"
            d="M1180 250 H1330 L1390 190 H1600"
          />

          <path
            className="circuit-path circuit-delay-3"
            d="M1200 620 H1360 L1430 550 H1600"
          />

          <path
            className="circuit-path circuit-delay-1"
            d="M0 780 H150 L220 850 H390"
          />

          <path
            className="circuit-path circuit-delay-3"
            d="M0 900 H220 L280 840 H470"
          />

          <path
            className="circuit-path circuit-delay-2"
            d="M1110 870 H1290 L1360 800 H1600"
          />

          <path
            className="circuit-path circuit-delay-1"
            d="M1210 940 H1400 L1460 880 H1600"
          />

        </g>


        {nodes.map(([cx, cy], index) => (

          <rect
            key={index}
            x={cx - 3}
            y={cy - 3}
            width="6"
            height="6"
            fill={
              index % 2 === 0
                ? '#a855f7'
                : '#f97316'
            }
          />

        ))}

      </svg>


      <div className="hero-particle p1" />
      <div className="hero-particle p2" />
      <div className="hero-particle p3" />
      <div className="hero-particle p4" />
      <div className="hero-particle p5" />
      <div className="hero-particle p6" />

    </div>
  );
}