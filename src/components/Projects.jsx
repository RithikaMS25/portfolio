import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { PROJECTS } from '../data/projects.js';
import ProjectCard from './ProjectCard.jsx';
import AddProjectCard from './AddProjectCard.jsx';

const STORAGE_KEY = 'rms-portfolio-custom-projects';


/* ==================================================
   IMAGES FOR PROJECTS ADDED THROUGH ADD PROJECT FORM

   IMPORTANT:
   The title here must match the title you entered
   in the Add Project form.
================================================== */

const CUSTOM_PROJECT_IMAGES = {
  'Healthcare Chatbot':
    '/projects/healthcare-chatbot.jpg',

  'Mental Health Journal Analyzer':
    '/projects/AI mental Health.png',

  'OTT Platform Analysis':
    '/projects/Ott platform.png',

  'Contract Analysis System':
    '/projects/contract analysis.png',

  'Financial News Summarizer':
    '/projects/financial news Summariser.png',

  'Medical Note Classifier':
    '/projects/medical clinical note classifer.png',

  'StayVenture':
    '/projects/stayventure.jpg',

  'Blog Management System':
    '/projects/blog managemnet.png',

  'GenAI Study & Interview Tutor':
    '/projects/genai study.jpg',

  'Multimodal AI Coach':
    '/projects/multimodal-coach.jpg',
};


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


export default function Projects() {

  const [customProjects, setCustomProjects] = useState([]);


  /* ==================================================
     LOAD SAVED PROJECTS FROM LOCAL STORAGE
     AND ADD IMAGES TO THEM
  ================================================== */

  useEffect(() => {

    try {

      const saved = JSON.parse(
        localStorage.getItem(STORAGE_KEY) || '[]'
      );


      if (Array.isArray(saved)) {

        const projectsWithImages = saved.map((project) => {

          return {
            ...project,

            image:
              CUSTOM_PROJECT_IMAGES[project.title] ||
              project.image ||
              '',
          };

        });


        /* Update React state */

        setCustomProjects(projectsWithImages);


        /* Save updated projects back to localStorage */

        localStorage.setItem(
          STORAGE_KEY,
          JSON.stringify(projectsWithImages)
        );

      }

    } catch (error) {

      console.error(
        'Error loading custom projects:',
        error
      );

    }

  }, []);



  /* ==================================================
     ADD NEW PROJECT
  ================================================== */

  function handleAdd(project) {

    setCustomProjects((prev) => {

      /*
        If image was entered manually in the form,
        use that image.

        Otherwise try to find image using project title.
      */

      const projectWithImage = {

        ...project,

        image:
          project.image ||
          CUSTOM_PROJECT_IMAGES[project.title] ||
          '',

      };


      const next = [
        ...prev,
        projectWithImage,
      ];


      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(next)
      );


      return next;

    });

  }



  /* ==================================================
     COMBINE ORIGINAL + CUSTOM PROJECTS
  ================================================== */

  const allProjects = [
    ...PROJECTS,
    ...customProjects,
  ];



  return (

    <section
      id="projects"
      className="
        relative
        bg-ink-950
        px-6
        py-28
        md:px-12
      "
    >

      {/* BACKGROUND GRID */}

      <div
        className="
          grid-texture
          pointer-events-none
          absolute
          inset-0
          opacity-30
        "
        aria-hidden="true"
      />



      <div className="relative mx-auto max-w-6xl">


        {/* SECTION LABEL */}

        <motion.div
          {...fadeUp()}
          className="
            mb-6
            flex
            items-center
            gap-3
          "
        >

          <span className="h-px w-10 bg-ivory/25" />

          <span
            className="
              font-mono
              text-[11px]
              uppercase
              tracking-wideish
              text-ivory/45
            "
          >
            04 · Work
          </span>

        </motion.div>



        {/* TITLE */}

        <motion.h2
          {...fadeUp(0.05)}
          className="
            font-display
            text-4xl
            font-semibold
            tracking-tightest
            text-ivory
            md:text-6xl
          "
        >
          Projects
        </motion.h2>



        {/* DESCRIPTION */}

        <motion.p
          {...fadeUp(0.1)}
          className="
            mt-4
            max-w-lg
            font-body
            text-ivory/55
          "
        >
          Everything I&rsquo;ve built, one consistent showcase —
          no featured tier, no archive.
        </motion.p>



        {/* PROJECT GRID */}

        <div
          className="
            mt-16
            grid
            grid-cols-1
            gap-6
            sm:grid-cols-2
            lg:grid-cols-3
          "
        >

          {allProjects.map((project, i) => (

            <ProjectCard
              key={project.id}
              project={project}
              index={i}
            />

          ))}


          {/* ADD PROJECT CARD */}

          <AddProjectCard
            onAdd={handleAdd}
          />

        </div>

      </div>

    </section>

  );
}