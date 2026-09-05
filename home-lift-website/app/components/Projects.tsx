"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import {
  MapPin,
  ChevronDown,
  ChevronUp,
  ArrowUpRight,
} from "lucide-react";

type ProjectStatus = "Completed" | "Ongoing" | "Inactive";

type Project = {
  id: number;
  title: string;
  location: string;
  type: string;
  description: string;
  status: ProjectStatus;
  image: string;
};

export default function Projects() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [showAll, setShowAll] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const [loading, setLoading] = useState(true);
  const [apiError, setApiError] = useState("");
  const [expandedProjectId, setExpandedProjectId] = useState<number | null>(
    null
  );

  /* =========================================================
     LOAD PROJECTS
  ========================================================= */

  const loadProjects = useCallback(async () => {
    try {
      const response = await fetch("/api/projects", {
        method: "GET",
        cache: "no-store",
        headers: {
          Accept: "application/json",
        },
      });

      if (!response.ok) {
        throw new Error(`Projects API error: ${response.status}`);
      }

      const data: unknown = await response.json();

      if (!Array.isArray(data)) {
        throw new Error("Invalid projects data received.");
      }

      const validProjects = data.filter(
        (project): project is Project =>
          typeof project === "object" &&
          project !== null &&
          typeof (project as Project).id === "number" &&
          typeof (project as Project).title === "string" &&
          typeof (project as Project).location === "string" &&
          typeof (project as Project).type === "string" &&
          typeof (project as Project).description === "string" &&
          ((project as Project).status === "Completed" ||
            (project as Project).status === "Ongoing" ||
            (project as Project).status === "Inactive") &&
          typeof (project as Project).image === "string"
      );

      setProjects((previous) => {
        if (
          JSON.stringify(previous) ===
          JSON.stringify(validProjects)
        ) {
          return previous;
        }

        return validProjects;
      });

      setApiError("");
    } catch (error) {
      console.error("Projects API fetch error:", error);

      setApiError(
        error instanceof Error
          ? error.message
          : "Unable to load projects."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  /* =========================================================
     INITIAL LOAD
  ========================================================= */

  useEffect(() => {
    loadProjects();
  }, [loadProjects]);

  /* =========================================================
     REFRESH WHEN TAB / WINDOW BECOMES ACTIVE
     
     No setInterval.
     This prevents unnecessary repeated API requests.
  ========================================================= */

  useEffect(() => {
    const handleFocus = () => {
      loadProjects();
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === "visible") {
        loadProjects();
      }
    };

    window.addEventListener("focus", handleFocus);

    document.addEventListener(
      "visibilitychange",
      handleVisibilityChange
    );

    return () => {
      window.removeEventListener("focus", handleFocus);

      document.removeEventListener(
        "visibilitychange",
        handleVisibilityChange
      );
    };
  }, [loadProjects]);

  /* =========================================================
     FILTER ACTIVE PROJECTS
  ========================================================= */

  const activeProjects = projects.filter(
    (project) =>
      project.status === "Completed" ||
      project.status === "Ongoing"
  );

  const visibleProjects = showAll
    ? activeProjects
    : activeProjects.slice(0, 3);

  const hasMoreProjects = activeProjects.length > 3;

  /* =========================================================
     DESCRIPTION HELPERS
  ========================================================= */

  const isLongDescription = (description: string) => {
    return description.length > 150;
  };

  const handleToggleDescription = (id: number) => {
    setExpandedProjectId((current) =>
      current === id ? null : id
    );
  };

  /* =========================================================
     SMOOTH SCROLL
  ========================================================= */

  const smoothScrollTo = (
    targetY: number,
    duration = 700
  ) => {
    const startY = window.scrollY;
    const distance = targetY - startY;
    const startTime = performance.now();

    const easeInOutCubic = (t: number) =>
      t < 0.5
        ? 4 * t * t * t
        : 1 - Math.pow(-2 * t + 2, 3) / 2;

    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;

      const progress = Math.min(
        elapsed / duration,
        1
      );

      const easedProgress =
        easeInOutCubic(progress);

      window.scrollTo(
        0,
        startY + distance * easedProgress
      );

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        setIsAnimating(false);
      }
    };

    requestAnimationFrame(animate);
  };

  /* =========================================================
     MORE PROJECTS
  ========================================================= */

  const handleMoreProjects = () => {
    if (isAnimating) {
      return;
    }

    setIsAnimating(true);
    setShowAll(true);

    setTimeout(() => {
      const element =
        document.getElementById("more-projects");

      if (!element) {
        setIsAnimating(false);
        return;
      }

      const targetY =
        element.getBoundingClientRect().top +
        window.scrollY -
        90;

      smoothScrollTo(targetY);
    }, 100);
  };

  /* =========================================================
     SHOW LESS
  ========================================================= */

  const handleShowLess = () => {
    if (isAnimating) {
      return;
    }

    setIsAnimating(true);

    setShowAll(false);
    setExpandedProjectId(null);

    setTimeout(() => {
      const element =
        document.getElementById("projects");

      if (!element) {
        setIsAnimating(false);
        return;
      }

      const targetY =
        element.getBoundingClientRect().top +
        window.scrollY -
        80;

      smoothScrollTo(targetY);
    }, 100);
  };

  /* =========================================================
     RENDER
  ========================================================= */

  return (
    <section
      id="projects"
      className="scroll-mt-24 bg-slate-50 py-24"
    >
      <div className="mx-auto max-w-7xl px-6">
        {/* =====================================================
            HEADER
        ===================================================== */}

        <div className="max-w-2xl">
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-amber-600">
            Our Projects
          </p>

          <h2 className="mt-3 text-4xl font-bold text-slate-950 md:text-5xl">
            Our work speaks for itself.
          </h2>

          <p className="mt-5 leading-7 text-slate-600">
            Explore our residential lift installations and
            ongoing projects.
          </p>
        </div>

        {/* =====================================================
            API ERROR
        ===================================================== */}

        {apiError && (
          <div className="mt-8 rounded-2xl border border-red-200 bg-red-50 px-5 py-4 text-sm text-red-600">
            Unable to load projects right now.
          </div>
        )}

        {/* =====================================================
            LOADING
        ===================================================== */}

        {loading && (
          <div className="mt-12 rounded-3xl border border-slate-200 bg-white py-16 text-center">
            <div className="mx-auto h-8 w-8 animate-spin rounded-full border-4 border-slate-200 border-t-amber-500" />

            <p className="mt-4 text-sm text-slate-500">
              Loading our projects...
            </p>
          </div>
        )}

        {/* =====================================================
            NO PROJECTS
        ===================================================== */}

        {!loading && activeProjects.length === 0 && (
          <div className="mt-12 rounded-3xl border border-dashed border-slate-300 bg-white py-16 text-center">
            <h3 className="text-xl font-bold text-slate-950">
              Projects coming soon
            </h3>

            <p className="mt-2 text-sm text-slate-500">
              We are currently building our project
              portfolio.
            </p>
          </div>
        )}

        {/* =====================================================
            PROJECT LIST
        ===================================================== */}

        {!loading && activeProjects.length > 0 && (
          <>
            <div
              id="more-projects"
              className="mt-12 grid gap-7 md:grid-cols-2 lg:grid-cols-3"
            >
              {visibleProjects.map((project) => {
                const isExpanded =
                  expandedProjectId === project.id;

                const hasLongDescription =
                  isLongDescription(
                    project.description
                  );

                return (
                  <article
                    key={project.id}
                    className="
                      group
                      flex
                      flex-col
                      overflow-hidden
                      rounded-3xl
                      border
                      border-slate-200
                      bg-white
                      shadow-sm
                      transition-all
                      duration-500
                      ease-out
                      hover:-translate-y-1
                      hover:shadow-xl
                    "
                  >
                    {/* =================================================
                        IMAGE
                        Fixed height so card size does not change
                    ================================================= */}

                    <div className="relative h-72 shrink-0 overflow-hidden">
                      {project.image ? (
                        <Image
                          src={project.image}
                          alt={project.title}
                          fill
                          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          className="
                            object-cover
                            transition-transform
                            duration-700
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

                    {/* =================================================
                        CARD CONTENT
                    ================================================= */}

                    <div className="flex flex-1 flex-col p-6">
                      {/* =================================================
                          TITLE + STATUS
                      ================================================= */}

                      <div className="flex items-start justify-between gap-4">
                        <div className="min-w-0">
                          <h3 className="text-xl font-bold text-slate-950">
                            {project.title}
                          </h3>

                          <div className="mt-2 flex items-center gap-2 text-sm text-slate-500">
                            <MapPin
                              size={15}
                              className="shrink-0"
                            />

                            <span className="truncate">
                              {project.location}
                            </span>
                          </div>
                        </div>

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
                          {project.status}
                        </span>
                      </div>

                      {/* =================================================
                          PROJECT TYPE
                      ================================================= */}

                      <p className="mt-4 text-sm font-semibold text-amber-600">
                        {project.type}
                      </p>

                      {/* =================================================
                          DESCRIPTION
                          
                          Fixed minimum area.
                          More/Back expands inside the card.
                      ================================================= */}

                      <div
                        className={`
                          mt-3
                          overflow-hidden
                          transition-[max-height]
                          duration-300
                          ease-in-out
                          ${
                            isExpanded
                              ? "max-h-[1000px]"
                              : "max-h-[72px]"
                          }
                        `}
                      >
                        <p
                          className={`
                            leading-6
                            text-slate-600
                            ${
                              !isExpanded
                                ? "line-clamp-3"
                                : ""
                            }
                          `}
                        >
                          {project.description}
                        </p>
                      </div>

                      {/* =================================================
                          MORE / BACK + ARROW
                      ================================================= */}

                      <div className="mt-4 flex items-center justify-between">
                        {hasLongDescription ? (
                          <button
                            type="button"
                            onClick={() =>
                              handleToggleDescription(
                                project.id
                              )
                            }
                            aria-expanded={isExpanded}
                            className="
                              inline-flex
                              items-center
                              gap-2
                              rounded-full
                              px-4
                              py-2
                              text-sm
                              font-semibold
                              text-amber-600
                              transition-all
                              duration-200
                              hover:bg-amber-50
                              active:scale-95
                            "
                          >
                            <span>
                              {isExpanded
                                ? "Back"
                                : "More"}
                            </span>

                            {isExpanded ? (
                              <ChevronUp size={17} />
                            ) : (
                              <ChevronDown size={17} />
                            )}
                          </button>
                        ) : (
                          <span />
                        )}

                        <ArrowUpRight
                          size={20}
                          className="
                            text-amber-600
                            transition-all
                            duration-500
                            ease-out
                            group-hover:translate-x-1
                            group-hover:-translate-y-1
                          "
                        />
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* =========================================================
                MORE PROJECTS BUTTON
            ========================================================= */}

            {hasMoreProjects && !showAll && (
              <div className="mt-14 flex justify-center">
                <button
                  type="button"
                  onClick={handleMoreProjects}
                  disabled={isAnimating}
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
                    duration-300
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
                      duration-300
                      group-hover:translate-y-1
                    "
                  />
                </button>
              </div>
            )}

            {/* =========================================================
                SHOW LESS BUTTON
            ========================================================= */}

            {hasMoreProjects && showAll && (
              <div className="mt-14 flex justify-center">
                <button
                  type="button"
                  onClick={handleShowLess}
                  disabled={isAnimating}
                  className="
                    group
                    inline-flex
                    items-center
                    gap-3
                    rounded-full
                    border
                    border-slate-300
                    px-8
                    py-4
                    text-sm
                    font-semibold
                    text-slate-700
                    transition-all
                    duration-300
                    hover:border-amber-500
                    hover:bg-amber-50
                    hover:text-amber-600
                    disabled:cursor-not-allowed
                    disabled:opacity-60
                  "
                >
                  <span>
                    {isAnimating
                      ? "Please wait..."
                      : "Show Less"}
                  </span>

                  <ChevronUp size={18} />
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}