"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
  MapPin,
  ChevronDown,
  ArrowUpRight,
} from "lucide-react";

type Project = {
  id: number;
  title: string;
  location: string;
  type: string;
  description: string;
  status: "Completed" | "Ongoing" | "Inactive";
  image: string;
};

export default function Projects() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [showAll, setShowAll] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);

  /* -------------------------------------------------
     LOAD PROJECTS
  ------------------------------------------------- */

  const loadProjects = () => {
    try {
      const savedProjects =
        localStorage.getItem("kvm-projects");

      if (savedProjects) {
        const parsedProjects = JSON.parse(savedProjects);

        if (Array.isArray(parsedProjects)) {
          setProjects(parsedProjects);
        } else {
          setProjects([]);
        }
      } else {
        setProjects([]);
      }
    } catch (error) {
      console.error(
        "Failed to load projects:",
        error
      );

      setProjects([]);
    }
  };

  /* -------------------------------------------------
     INITIAL LOAD
  ------------------------------------------------- */

  useEffect(() => {
    loadProjects();

    /* Listen for localStorage changes */
    const handleStorageChange = () => {
      loadProjects();
    };

    window.addEventListener(
      "storage",
      handleStorageChange
    );

    /* Reload when returning to the tab */
    const handleFocus = () => {
      loadProjects();
    };

    window.addEventListener(
      "focus",
      handleFocus
    );

    return () => {
      window.removeEventListener(
        "storage",
        handleStorageChange
      );

      window.removeEventListener(
        "focus",
        handleFocus
      );
    };
  }, []);

  /* -------------------------------------------------
     ONLY ACTIVE PROJECTS
  ------------------------------------------------- */

  const activeProjects = projects.filter(
    (project) =>
      project.status === "Completed" ||
      project.status === "Ongoing"
  );

  /* -------------------------------------------------
     PROJECT LIMIT
  ------------------------------------------------- */

  const visibleProjects = showAll
    ? activeProjects
    : activeProjects.slice(0, 3);

  const hasMoreProjects =
    activeProjects.length > 3;

  /* -------------------------------------------------
     CUSTOM SMOOTH SCROLL
     
     2200ms = 2.2 seconds
  ------------------------------------------------- */

  const smoothScrollTo = (
    targetY: number,
    duration = 2200
  ) => {
    const startY = window.scrollY;

    const distance = targetY - startY;

    const startTime = performance.now();

    /* Cinematic ease-in-out */
    const easeInOutCubic = (t: number) => {
      if (t < 0.5) {
        return 4 * t * t * t;
      }

      return (
        1 -
        Math.pow(-2 * t + 2, 3) / 2
      );
    };

    const animate = (
      currentTime: number
    ) => {
      const elapsed =
        currentTime - startTime;

      const progress = Math.min(
        elapsed / duration,
        1
      );

      const easedProgress =
        easeInOutCubic(progress);

      window.scrollTo(
        0,
        startY +
          distance * easedProgress
      );

      if (progress < 1) {
        requestAnimationFrame(
          animate
        );
      } else {
        setIsAnimating(false);
      }
    };

    requestAnimationFrame(animate);
  };

  /* -------------------------------------------------
     MORE PROJECTS
  ------------------------------------------------- */

  const handleMoreProjects = () => {
    if (isAnimating) return;

    setIsAnimating(true);

    /* First reveal all projects */
    setShowAll(true);

    /*
      Wait for React to render the additional
      project cards before scrolling.
    */
    setTimeout(() => {
      const element =
        document.getElementById(
          "more-projects"
        );

      if (!element) {
        setIsAnimating(false);
        return;
      }

      const targetY =
        element.getBoundingClientRect()
          .top +
        window.scrollY -
        90;

      smoothScrollTo(
        targetY,
        2200
      );
    }, 200);
  };

  /* -------------------------------------------------
     SHOW LESS
  ------------------------------------------------- */

  const handleShowLess = () => {
    if (isAnimating) return;

    setIsAnimating(true);

    setShowAll(false);

    setTimeout(() => {
      const element =
        document.getElementById(
          "projects"
        );

      if (!element) {
        setIsAnimating(false);
        return;
      }

      const targetY =
        element.getBoundingClientRect()
          .top +
        window.scrollY -
        80;

      smoothScrollTo(
        targetY,
        2200
      );
    }, 150);
  };

  /* -------------------------------------------------
     JSX
  ------------------------------------------------- */

  return (
    <section
      id="projects"
      className="scroll-mt-24 bg-slate-50 py-24"
    >
      <div className="mx-auto max-w-7xl px-6">

        {/* -----------------------------------------
            HEADING
        ------------------------------------------ */}

        <div className="max-w-2xl">

          <p className="text-sm font-bold uppercase tracking-[0.25em] text-amber-600">
            Our Projects
          </p>

          <h2 className="mt-3 text-4xl font-bold text-slate-950 md:text-5xl">
            Our work speaks for itself.
          </h2>

          <p className="mt-5 leading-7 text-slate-600">
            Explore our residential lift
            installations and ongoing
            projects.
          </p>

        </div>

        {/* -----------------------------------------
            EMPTY STATE
        ------------------------------------------ */}

        {activeProjects.length === 0 && (
          <div className="mt-12 rounded-3xl border border-dashed border-slate-300 bg-white py-16 text-center">

            <h3 className="text-xl font-bold text-slate-950">
              Projects coming soon
            </h3>

            <p className="mt-2 text-sm text-slate-500">
              We are currently building
              our project portfolio.
            </p>

          </div>
        )}

        {/* -----------------------------------------
            PROJECTS
        ------------------------------------------ */}

        {activeProjects.length > 0 && (
          <>
            <div
              id="more-projects"
              className="mt-12 grid gap-7 md:grid-cols-2 lg:grid-cols-3"
            >

              {visibleProjects.map(
                (project, index) => (
                  <article
                    key={project.id}
                    className={`
                      group
                      overflow-hidden
                      rounded-3xl
                      border
                      border-slate-200
                      bg-white
                      shadow-sm
                      transition-all
                      duration-700
                      ease-out
                      hover:-translate-y-1
                      hover:shadow-xl
                    `}
                  >

                    {/* --------------------------------
                        IMAGE
                    --------------------------------- */}

                    <div className="relative h-72 overflow-hidden">

                      {project.image ? (
                        <Image
                          src={project.image}
                          alt={project.title}
                          fill
                          sizes="
                            (max-width: 768px) 100vw,
                            (max-width: 1024px) 50vw,
                            33vw
                          "
                          className="
                            object-cover
                            transition-transform
                            duration-1000
                            ease-out
                            group-hover:scale-105
                          "
                          unoptimized={project.image.startsWith(
                            "data:"
                          )}
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center bg-slate-100 text-sm text-slate-400">
                          No Image
                        </div>
                      )}

                    </div>

                    {/* --------------------------------
                        CONTENT
                    --------------------------------- */}

                    <div className="p-6">

                      <div className="flex items-start justify-between gap-4">

                        <div>

                          <h3 className="text-xl font-bold text-slate-950">
                            {project.title}
                          </h3>

                          <div className="mt-2 flex items-center gap-2 text-sm text-slate-500">

                            <MapPin
                              size={15}
                            />

                            <span>
                              {
                                project.location
                              }
                            </span>

                          </div>

                        </div>

                        {/* STATUS */}

                        <span
                          className={`
                            shrink-0
                            rounded-full
                            px-3
                            py-1
                            text-xs
                            font-semibold
                            ${
                              project.status ===
                              "Completed"
                                ? "bg-green-100 text-green-700"
                                : "bg-amber-100 text-amber-700"
                            }
                          `}
                        >
                          {
                            project.status
                          }
                        </span>

                      </div>

                      {/* TYPE */}

                      <p className="mt-4 text-sm font-semibold text-amber-600">
                        {project.type}
                      </p>

                      {/* DESCRIPTION */}

                      <p className="mt-3 leading-6 text-slate-600">
                        {
                          project.description
                        }
                      </p>

                      {/* ARROW */}

                      <div className="mt-5 flex justify-end">

                        <ArrowUpRight
                          size={20}
                          className="
                            text-amber-600
                            transition-all
                            duration-700
                            ease-out
                            group-hover:translate-x-1
                            group-hover:-translate-y-1
                          "
                        />

                      </div>

                    </div>

                  </article>
                )
              )}

            </div>

            {/* ---------------------------------------
                MORE PROJECTS BUTTON
            ---------------------------------------- */}

            {hasMoreProjects &&
              !showAll && (
                <div className="mt-14 flex justify-center">

                  <button
                    onClick={
                      handleMoreProjects
                    }
                    disabled={
                      isAnimating
                    }
                    className="
                      group
                      inline-flex
                      items-center
                      gap-3
                      rounded-full
                      bg-slate-950
                      px-8
                      py-4
                      text-sm
                      font-semibold
                      text-white
                      transition-all
                      duration-700
                      ease-out
                      hover:bg-amber-500
                      hover:text-slate-950
                      disabled:cursor-not-allowed
                      disabled:opacity-60
                    "
                  >

                    <span>
                      {isAnimating
                        ? "Loading Projects..."
                        : "More Projects"}
                    </span>

                    <ChevronDown
                      size={18}
                      className="
                        transition-transform
                        duration-700
                        ease-out
                        group-hover:translate-y-1
                      "
                    />

                  </button>

                </div>
              )}

            {/* ---------------------------------------
                SHOW LESS BUTTON
            ---------------------------------------- */}

            {hasMoreProjects &&
              showAll && (
                <div className="mt-14 flex justify-center">

                  <button
                    onClick={
                      handleShowLess
                    }
                    disabled={
                      isAnimating
                    }
                    className="
                      rounded-full
                      border
                      border-slate-300
                      px-8
                      py-4
                      text-sm
                      font-semibold
                      text-slate-700
                      transition-all
                      duration-700
                      ease-out
                      hover:border-amber-500
                      hover:bg-amber-50
                      hover:text-amber-600
                      disabled:cursor-not-allowed
                      disabled:opacity-60
                    "
                  >

                    {isAnimating
                      ? "Please wait..."
                      : "Show Less"}

                  </button>

                </div>
              )}

          </>
        )}

      </div>
    </section>
  );
}