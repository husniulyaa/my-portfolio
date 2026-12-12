"use client";
import { useState } from "react";

const projects = [
  {
    title: "TandaIU",
    category: "Mobile App Development",
    status: "Finished",
    image: "/images/TandaIU.jpg",
    description:
      "A mobile application for managing practicum attendance, schedules, and sessions for students and teaching assistants.",
    technologies: ["React Native", "Expo", "EAS", "Firebase", "JavaScript"],
    url: "https://github.com/Sza288/TandaIU.git",
    linkLabel: "View Repository",
  },
  {
    title: "DiServe",
    category: "Web Development",
    status: "Finished",
    image: "/images/DiServe.jpg",
    description:
      "A web application for managing campus facilities and related services.",
    technologies: ["Laravel", "PHP", "Supabase", "PostgreSQL"],
    url: "https://github.com/husniulyaa/DiServe-facility-management-system.git",
    linkLabel: "View Repository",
  },
  {
    title: "JARA",
    category: "Web Development",
    status: "Finished",
    image: "/images/JARA.jpg",
    description:
      "A task management and collaboration platform developed as an academic project.",
    technologies: ["Laravel", "PHP", "MySQL"],
    url: "https://github.com/BirelaMP/PPK-Kelompok-4-C2-JARA.git",
    linkLabel: "View Repository",
  },

  {
    title: "Floara",
    category: "UI/UX Design",
    status: "Design Prototype",
    image: "/images/Floara.jpg",
    description:
      "A menstrual emergency support app concept designed to help users find nearby access to menstrual pads and emergency assistance.",
    technologies: ["Figma", "UI/UX Design", "Prototyping"],
    url: "https://www.figma.com/proto/vRhYShMJebdr0tauobpuHQ/Floara?node-id=0-1&t=GjHlHrvCUWu82NRN-1",
    linkLabel: "View Prototype",
  },
  {
    title: "DipsHub",
    category: "UI/UX Design",
    status: "Design Prototype",
    image: "/images/DipsHub.jpg",
    description:
      "A knowledge management platform for DIPYO and DIMTRIK UNDIP, designed to provide vehicle location information and driver-reported road condition updates, such as vehicle breakdowns and flooding, to support route adjustments and operational coordination.",
    technologies: ["Figma", "UI/UX Design", "Prototyping"],
    url: "https://www.figma.com/proto/2cCj8jiBbr6zc3r94Qkckh/DESAIN-DIPSHub-FINAL?t=GjHlHrvCUWu82NRN-1",
    linkLabel: "View Prototype",
  },
  {
    title: "TerasKarsa",
    category: "UI/UX Design",
    status: "Design Prototype",
    image: "/images/TerasKarsa.jpg",
    description:
      "A platform concept connecting learners seeking free tutoring with volunteer teachers willing to share their knowledge and provide accessible learning opportunities.",
    technologies: ["Figma", "UI/UX Design", "Prototyping"],
    url: "https://www.figma.com/proto/8xY8fry7fg9tRhwWA3nzed/Untitled?node-id=551-1607&p=f&t=7KH5qmKwzQMHu43s-1&scaling=min-zoom&content-scaling=fixed&page-id=551%3A93&starting-point-node-id=551%3A1822&show-proto-sidebar=1",
    linkLabel: "View Prototype",
  },
  {
    title: "Eufoni",
    category: "Web Development & UI/UX Design",
    status: "In Progress",
    image: "/images/eufoni.jpg",
    description:
      "An experience for self discovery that helps users explore their personality and current mood through music and vibe matching.",
    technologies: ["Figma", "UI/UX Design", "Web Development", "Prototyping"],
    url: "https://www.figma.com/proto/LnGNzkRJyaA7QCj3cocTnC/Eufoni?node-id=21-471&t=VGEduj1Qav1dMJld-1",
    linkLabel: "View Prototype",
  },
  {
    title: "Smart Parking Detection System",
    category: "Computer Vision",
    status: "Prototype",
    image: "/images/smart-parking-detection.jpg",
    description:
      "A computer vision prototype that detects motorcycles from parking area images and estimates available parking spaces using object detection.",
    technologies: ["Python", "YOLO11", "OpenCV", "Roboflow", "Gradio"],
  },
  {
    title: "Tervia",
    category: "Web Development",
    status: "Prototype",
    image: "/images/Tervia.jpg",
    description:
      "Tervia is an AI-assisted exam monitoring platform designed to centralize individual participant camera feeds into a single supervisor dashboard. It incorporates computer vision-based movement detection and audio anomaly analysis to flag potentially suspicious activities and generate alerts for further review by exam supervisors.",
    technologies: ["HTML", "CSS", "JavaScript", "Face Detection API"],
    url: "https://github.com/dianberlianhutasoit/Tervia/tree/redesign/tervia-brand-experience",
    linkLabel: "View Repository",
  },
];

export default function Projects() {
  const [activeProject, setActiveProject] = useState(0);

  function handlePrevious() {
    setActiveProject((current) => (current - 1 + projects.length) % projects.length);
  }

  function handleNext() {
    setActiveProject((current) => (current + 1) % projects.length);
  }

  return (
    <section
      id="projects"
      className="project-section relative overflow-hidden bg-cabin px-8 pb-32 pt-14 md:pt-16"
    >
      <div className="absolute -right-32 top-20 h-96 w-96 rounded-full bg-teal/20 blur-[120px]"></div>
      <div className="absolute -bottom-32 -left-20 h-96 w-96 rounded-full bg-coral/10 blur-[120px]"></div>

      <div className="relative z-10 mx-auto max-w-6xl">
        <h2
          data-reveal
          data-reveal-order="0"
          className="text-4xl font-semibold text-cream md:text-5xl"
        >
          Things I&apos;ve Built
        </h2>

        <p
          data-reveal
          data-reveal-order="1"
          className="mt-6 max-w-2xl text-base leading-8 text-cream/70"
        >
          A collection of projects where I explore ideas, experiment with
          technologies, and build solutions to problems in the real world.
        </p>

        <div className="relative mt-6">
          <div className="relative h-[750px] md:h-[800px]">
            {projects.map((project, index) => {
              let offset = index - activeProject;
              if (offset > projects.length / 2) {
                offset -= projects.length;
              }
              if (offset < -projects.length / 2) {
                offset += projects.length;
              }
              return (
                <div
                  key={project.title}
                  className="project-card absolute left-1/2 top-0 w-[85%] max-w-[500px] overflow-hidden rounded-3xl border border-white/20 bg-[#D8E7F5]/10 shadow-2xl backdrop-blur-xl transition-all duration-700 ease-in-out sm:w-[75%]"
                  style={{
                    transform: `translateX(calc(-50% + ${offset * 58}%)) scale(${offset === 0 ? 1 : 0.82})`,
                    zIndex: projects.length - Math.abs(offset),
                    opacity: offset === 0 ? 1 : 0.18,
                  }}
                >
                  <div className="group relative w-full overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="block h-auto w-full object-contain transition duration-700 ease-out group-hover:scale-[1.02]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent"></div>

                    <div data-reveal data-reveal-order="1" className="absolute bottom-5 left-5">
                      <span className="rounded-full border border-white/30 bg-white/15 px-4 py-2 text-xs text-white shadow-lg backdrop-blur-md">
                        {project.category}
                      </span>
                    </div>

                    <div data-reveal data-reveal-order="1" className="absolute right-5 top-5">
                      <span className="rounded-full border border-white/20 bg-ink/40 px-3 py-1.5 text-xs text-cream backdrop-blur-md">
                        {project.status}
                      </span>
                    </div>

                  </div>

                  <div className="p-7 md:p-9">
                    <h3 data-reveal data-reveal-order="1" className="mt-3 text-2xl font-semibold text-cream md:text-3xl">
                      {project.title}
                    </h3>

                    <p data-reveal data-reveal-order="2" className="mt-5 text-sm leading-7 text-cream/65">
                      {project.description}
                    </p>

                    <div className="mt-7">
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.map((tech, techIndex) => (
                          <span
                            key={tech}
                            data-reveal
                            data-reveal-order={Math.min(techIndex + 3, 6)}
                            className="project-tech-tag rounded-full border border-white/15 bg-white/5 px-3 py-2 text-xs text-cream/80"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {project.url && (
                      <a
                        data-reveal
                        data-reveal-order="7"
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(event) => event.stopPropagation()}
                        className="mt-4 inline-block text-xs font-medium text-cream/75 underline decoration-white/30 underline-offset-4 transition-colors hover:text-terracotta hover:decoration-terracotta focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-terracotta"
                      >
                        {project.linkLabel}
                      </a>
                    )}
                  </div>
                </div>
              );
            })}
            <button
              onClick={handlePrevious}
              aria-label="Previous project"
              className="project-navigation-zone project-navigation-zone--previous absolute inset-y-0 left-0 z-20 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta"
            />
            <button
              onClick={handleNext}
              aria-label="Next project"
              className="project-navigation-zone project-navigation-zone--next absolute inset-y-0 right-0 z-20 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta"
            />
          </div>

          <div className="mx-auto -mt-10 flex w-fit -translate-y-10 items-center gap-4 rounded-full border border-white/15 bg-white/10 px-4 py-3 shadow-lg backdrop-blur-xl">
            <button
              onClick={handlePrevious}
              aria-label="Previous project"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-cream transition hover:bg-white/20"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M15 18l-6-6 6-6" />
              </svg>
            </button>

            <div className="min-w-36 text-center">
              <p data-reveal data-reveal-order="0" className="text-xs font-medium text-cream">
                {projects[activeProject].title}
              </p>

              <p data-reveal data-reveal-order="1" className="mt-1 text-[10px] uppercase tracking-widest text-cream/40">
                {activeProject + 1} / {projects.length}
              </p>
            </div>

            <button
              onClick={handleNext}
              aria-label="Next project"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-cream transition hover:bg-white/20"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M9 18l6-6-6-6" />
              </svg>
            </button>
          </div>

          <div className="mt-5 flex -translate-y-10 justify-center gap-2">
            {projects.map((project, index) => (
              <button
                key={project.title}
                onClick={() => setActiveProject(index)}
                aria-label={`Show ${project.title}`}
                data-reveal
                data-reveal-order={Math.min(index + 1, 6)}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  activeProject === index
                    ? "w-7 bg-teal"
                      : "w-1.5 bg-cream/30 hover:bg-cream/60"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
