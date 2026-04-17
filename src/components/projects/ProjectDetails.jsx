import React, { useEffect, useMemo } from "react";
import { useSelector } from "react-redux";
import { motion } from "framer-motion";
import { FiArrowLeft, FiExternalLink, FiGithub } from "react-icons/fi";
import { getProjectBySlug } from "../../data/projects";
import { navigateHome } from "../../helper/router";

const isValidLink = (url) => typeof url === "string" && url.trim() && url !== "#";

const open = (url) => {
  if (!isValidLink(url)) return;
  window.open(url, "_blank", "noopener,noreferrer");
};

function ProjectDetails({ slug }) {
  const { themeColors, theme } = useSelector((state) => state.themeReducer);
  const project = useMemo(() => getProjectBySlug(slug), [slug]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [slug]);

  if (!project) {
    return (
      <section
        className="min-h-[70vh] py-24 px-4"
        style={{ backgroundColor: themeColors.bg }}
      >
        <div className="max-w-screen-xl mx-auto">
          <button
            onClick={() => navigateHome("/#projects")}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border"
            style={{
              borderColor: `${themeColors.border}80`,
              color: themeColors.text,
              backgroundColor: `${themeColors.cardBg}66`,
            }}
          >
            <FiArrowLeft /> Back
          </button>
          <h2
            className="mt-8 text-3xl md:text-4xl font-bold"
            style={{ color: themeColors.text }}
          >
            Project not found
          </h2>
          <p className="mt-3" style={{ color: themeColors.summeryText }}>
            The case study link is invalid or missing.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section
      className="relative overflow-hidden"
      style={{ backgroundColor: themeColors.bg }}
    >
      <div className="max-w-screen-xl mx-auto px-4 py-16 sm:py-20">
        <div className="flex flex-col gap-10">
          <div className="flex items-center justify-between gap-4 flex-wrap">
            <button
              onClick={() => navigateHome("/#projects")}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border transition-transform duration-300 hover:-translate-y-0.5"
              style={{
                borderColor: `${themeColors.border}80`,
                color: themeColors.text,
                backgroundColor: `${themeColors.cardBg}66`,
              }}
            >
              <FiArrowLeft /> Back to Latest Works
            </button>

            <div className="flex items-center gap-3">
              <button
                onClick={() => open(project.liveDemo)}
                disabled={!isValidLink(project.liveDemo)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full border"
                style={{
                  borderColor: `${themeColors.border}80`,
                  color: themeColors.text,
                  backgroundColor: `${themeColors.cardBg}66`,
                  opacity: isValidLink(project.liveDemo) ? 1 : 0.55,
                  cursor: isValidLink(project.liveDemo) ? "pointer" : "not-allowed",
                }}
              >
                Live <FiExternalLink />
              </button>
              <button
                onClick={() => open(project.githubRepo)}
                disabled={!isValidLink(project.githubRepo)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full border"
                style={{
                  borderColor: `${themeColors.border}80`,
                  color: themeColors.text,
                  backgroundColor: `${themeColors.cardBg}66`,
                  opacity: isValidLink(project.githubRepo) ? 1 : 0.55,
                  cursor: isValidLink(project.githubRepo) ? "pointer" : "not-allowed",
                }}
              >
                GitHub <FiGithub />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
            {/* Preview */}
            <motion.div
              className="relative rounded-[2rem] overflow-hidden border"
              style={{
                borderColor: `${themeColors.border}80`,
                background: `linear-gradient(135deg, ${themeColors.cardBg}, ${themeColors.bg})`,
                boxShadow: `0 30px 90px -40px ${
                  theme === "dark" ? "rgba(0,0,0,0.75)" : "rgba(0,0,0,0.18)"
                }`,
              }}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <div
                className="absolute -inset-1 opacity-30 blur-2xl"
                style={{
                  background: `radial-gradient(circle at 25% 20%, ${project.projectColor}55, transparent 60%)`,
                }}
              />
              <div className="relative p-7 sm:p-10">
                <img
                  src={project.image}
                  alt={`${project.title} preview`}
                  className="w-full h-auto rounded-3xl"
                  style={{
                    backgroundColor: themeColors.bg,
                    border: `1px solid ${themeColors.border}80`,
                  }}
                />
              </div>
            </motion.div>

            {/* Details */}
            <div className="max-w-xl">
              <div
                className="text-xs tracking-[0.2em] font-semibold"
                style={{ color: themeColors.secondary }}
              >
                {project.category}
              </div>

              <h1
                className="mt-4 text-4xl md:text-5xl font-bold leading-tight"
                style={{ color: themeColors.text }}
              >
                {project.title}
              </h1>

              <p className="mt-3 text-lg" style={{ color: themeColors.summeryText }}>
                {project.subtitle}
              </p>

              <p className="mt-6 leading-relaxed" style={{ color: themeColors.summeryText }}>
                {project.caseStudy?.overview || project.description}
              </p>

              <div className="mt-7 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 text-xs font-semibold rounded-full border"
                    style={{
                      color: themeColors.text,
                      borderColor: `${themeColors.border}80`,
                      backgroundColor: `${themeColors.cardBg}66`,
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Sections */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mt-4">
            <div
              className="rounded-2xl border p-7"
              style={{
                borderColor: `${themeColors.border}80`,
                backgroundColor: `${themeColors.cardBg}66`,
              }}
            >
              <h2 className="text-xl font-bold" style={{ color: themeColors.text }}>
                Responsibilities
              </h2>
              <ul className="mt-4 space-y-3" style={{ color: themeColors.summeryText }}>
                {(project.caseStudy?.responsibilities || []).map((item) => (
                  <li key={item} className="flex gap-3">
                    <span
                      className="mt-2 w-2 h-2 rounded-full shrink-0"
                      style={{ backgroundColor: project.projectColor }}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div
              className="rounded-2xl border p-7"
              style={{
                borderColor: `${themeColors.border}80`,
                backgroundColor: `${themeColors.cardBg}66`,
              }}
            >
              <h2 className="text-xl font-bold" style={{ color: themeColors.text }}>
                Key Highlights
              </h2>
              <ul className="mt-4 space-y-3" style={{ color: themeColors.summeryText }}>
                {(project.caseStudy?.highlights || []).map((item) => (
                  <li key={item} className="flex gap-3">
                    <span
                      className="mt-2 w-2 h-2 rounded-full shrink-0"
                      style={{ backgroundColor: project.projectColor }}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div
              className="rounded-2xl border p-7"
              style={{
                borderColor: `${themeColors.border}80`,
                backgroundColor: `${themeColors.cardBg}66`,
              }}
            >
              <h2 className="text-xl font-bold" style={{ color: themeColors.text }}>
                Chalanges for implementing
              </h2>
              <ul className="mt-4 space-y-3" style={{ color: themeColors.summeryText }}>
                {(project.caseStudy?.challenges || []).map((item) => (
                  <li key={item} className="flex gap-3">
                    <span
                      className="mt-2 w-2 h-2 rounded-full shrink-0"
                      style={{ backgroundColor: project.projectColor }}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div
              className="rounded-2xl border p-7"
              style={{
                borderColor: `${themeColors.border}80`,
                backgroundColor: `${themeColors.cardBg}66`,
              }}
            >
              <h2 className="text-xl font-bold" style={{ color: themeColors.text }}>
                More Details
              </h2>
              <ul className="mt-4 space-y-3" style={{ color: themeColors.summeryText }}>
                {(project.caseStudy?.moreDetails || []).map((item) => (
                  <li key={item} className="flex gap-3">
                    <span
                      className="mt-2 w-2 h-2 rounded-full shrink-0"
                      style={{ backgroundColor: project.projectColor }}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ProjectDetails;
