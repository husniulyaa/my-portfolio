"use client";
import { useState } from "react";

const projects = [
  {
    title: "Smart Parking Detection System",
    category: "Computer Vision",
    status: "Prototype",
    image: "/images/smart-parking-detection.jpg",
    description:
      "A computer vision prototype that detects motorcycles from parking-area images and estimates available parking spaces using object detection.",
    technologies: ["Python", "YOLO11", "OpenCV", "Roboflow", "Gradio"],
  },
  {
    title: "TandaIU",
    category: "Mobile App Development",
    status: "In Progress",
    image: "/images/TandaIU.jpg",
    description:
      "A mobile-based practicum attendance management application designed to help students and teaching assistants manage practicum schedules, sessions, and attendance.",
    technologies: ["React Native", "Expo", "EAS", "Firebase", "JavaScript"],
  },
  {
    title: "DiServe",
    category: "Web Development",
    status: "Finished",
    image: "/images/DiServe.jpg",
    description:
      "A web-based facility management system developed to support the management of campus facilities and related services.",
    technologies: ["Laravel", "PHP", "Supabase", "PostgreSQL"],
  },
  {
    title: "JARA",
    category: "Web Development",
    status: "Finished",
    image: "/images/JARA.jpg",
    description:
      "A task management and collaboration platform developed as an academic project.",
    technologies: ["Laravel", "PHP", "MySQL"],
  },

  {
    title: "Floara",
    category: "UI/UX Design",
    status: "Design Prototype",
    image: "/images/Floara.jpg",
    description:
      "A menstrual emergency support app concept designed to help users find nearby access to menstrual pads and emergency assistance.",
    technologies: ["Figma", "UI/UX Design", "Prototyping"],
  },
  {
    title: "DipsHub",
    category: "UI/UX Design",
    status: "Design Prototype",
    image: "/images/DipsHub.jpg",
    description:
      "A UI/UX design project focused on creating an intuitive and user-centered digital experience.",
    technologies: ["Figma", "UI/UX Design", "Prototyping"],
  },
  {
    title: "TerasKarsa",
    category: "UI/UX Design",
    status: "Design Prototype",
    image: "/images/TerasKarsa.jpg",
    description:
      "A UI/UX design project focused on translating an idea into a thoughtful digital experience.",
    technologies: ["Figma", "UI/UX Design", "Prototyping"],
  },
  {
    title: "Eufoni",
    category: "Web Development & UI/UX Design",
    status: "In Progress",
    image: "/images/eufoni.jpg",
    description:
      "A self-discovery experience that helps users explore their personality and current mood through music-vibe matching.",
    technologies: ["Figma", "UI/UX Design", "Web Development", "Prototyping"],
  },
];

export default function Projects() {
  const [activeProject, setActiveProject] = useState(0);

  function handlePrevious() {
    setActiveProject((activeProject - 1 + projects.length) % projects.length);
  }

  function handleNext() {
    setActiveProject((activeProject + 1) % projects.length);
  }

  return (
    <section
      id="projects"
      className="relative overflow-hidden bg-ink px-8 pb-32 pt-45"
    >
      <div className="absolute -right-32 top-20 h-96 w-96 rounded-full bg-teal/20 blur-[120px]"></div>
      <div className="absolute -bottom-32 -left-20 h-96 w-96 rounded-full bg-coral/10 blur-[120px]"></div>

      <div className="relative z-10 mx-auto max-w-6xl">
        <h2 className="text-4xl font-semibold text-cream md:text-5xl">
          Things I&apos;ve Built
        </h2>

        <p className="mt-6 max-w-2xl text-base leading-8 text-cream/70">
          A collection of projects where I explore ideas, experiment with
          technologies, and build solutions to real-world problems.
        </p>

        <div className="relative mt-16">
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
                  className="absolute left-1/2 top-0 w-[85%] max-w-[500px] overflow-hidden rounded-3xl border border-white/20 bg-[#34354F] shadow-2xl transition-all duration-700 ease-in-out sm:w-[75%]"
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

                    <div className="absolute bottom-5 left-5">
                      <span className="rounded-full border border-white/30 bg-white/15 px-4 py-2 text-xs text-white shadow-lg backdrop-blur-md">
                        {project.category}
                      </span>
                    </div>

                    <div className="absolute right-5 top-5">
                      <span className="rounded-full border border-white/20 bg-ink/40 px-3 py-1.5 text-xs text-cream backdrop-blur-md">
                        {project.status}
                      </span>
                    </div>

                    {offset === 0 && (
                      <>
                        <button
                          onClick={handlePrevious}
                          aria-label="Previous project"
                          className="absolute left-3 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-[#25263D]/80 text-white shadow-lg backdrop-blur-md transition hover:bg-[#25263D] md:h-12 md:w-12"
                        >
                          <svg
                            width="20"
                            height="20"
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

                        <button
                          onClick={handleNext}
                          aria-label="Next project"
                          className="absolute right-3 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-[#25263D]/80 text-white shadow-lg backdrop-blur-md transition hover:bg-[#25263D] md:h-12 md:w-12"
                        >
                          <svg
                            width="20"
                            height="20"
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
                      </>
                    )}
                  </div>

                  <div className="p-7 md:p-9">
                    <h3 className="mt-3 text-2xl font-semibold text-cream md:text-3xl">
                      {project.title}
                    </h3>

                    <p className="mt-5 text-sm leading-7 text-cream/65">
                      {project.description}
                    </p>

                    <div className="mt-7">
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full border border-white/15 bg-white/5 px-3 py-2 text-xs text-cream/80"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mx-auto -mt-10 flex w-fit items-center gap-4 rounded-full border border-white/15 bg-white/10 px-4 py-3 shadow-lg backdrop-blur-xl">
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
              <p className="text-xs font-medium text-cream">
                {projects[activeProject].title}
              </p>

              <p className="mt-1 text-[10px] uppercase tracking-widest text-cream/40">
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

          <div className="mt-5 flex justify-center gap-2">
            {projects.map((project, index) => (
              <button
                key={project.title}
                onClick={() => setActiveProject(index)}
                aria-label={`Show ${project.title}`}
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
      <div
        className="pointer-events-none absolute top-0 left-0 z-[5] h-[160px] w-full"
        style={{
          background: `linear-gradient(to bottom,
                    #F1EFF4 0%,
                    rgba(241,239,244,0.97) 12%,
                    rgba(241,239,244,0.88) 25%,
                    rgba(241,239,244,0.70) 40%,
                    rgba(241,239,244,0.45) 55%,
                    rgba(241,239,244,0.22) 70%,
                    rgba(241,239,244,0.08) 85%,
                    rgba(241,239,244,0) 100%)`,
        }}
      ></div>
      <div
        className="pointer-events-none absolute bottom-0 left-0 z-[1] h-[200px] w-full"
        style={{
          background: `linear-gradient(to bottom,
                    rgba(241,239,244,0) 0%,
                    rgba(241,239,244,0.03) 12%,
                    rgba(241,239,244,0.10) 25%,
                    rgba(241,239,244,0.25) 40%,
                    rgba(241,239,244,0.48) 55%,
                    rgba(241,239,244,0.72) 70%,
                    rgba(241,239,244,0.90) 85%,
                    #F1EFF4 100%)`,
        }}
      ></div>
    </section>
  );
}
