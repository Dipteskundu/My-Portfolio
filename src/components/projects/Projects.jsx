import React from "react";
import { useSelector } from "react-redux";
import { motion } from "framer-motion";
import { FiArrowUpRight, FiGithub, FiLink } from "react-icons/fi";
import { projects } from "../../data/projects";
import { navigateToProject } from "../../helper/router";
import {
  premiumCardReveal,
  premiumItemReveal,
  premiumSectionStagger,
} from "../../utils/scrollReveal";

const isValidLink = (url) => typeof url === "string" && url.trim() && url !== "#";

const LatestWorkCard = ({ project, index, themeColors, theme }) => {
  const isReversed = index % 2 === 1;

  const open = (url) => {
    if (!isValidLink(url)) return;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <motion.article
      className={`flex flex-col lg:flex-row ${
        isReversed ? "lg:flex-row-reverse" : ""
      } items-center gap-10 lg:gap-14`}
      variants={premiumCardReveal}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.35, margin: "-100px" }}
    >
      {/* Media */}
      <motion.div
        className="w-full lg:w-[58%]"
        variants={premiumItemReveal}
        whileHover={{ y: -6 }}
        transition={{ type: "spring", stiffness: 260, damping: 18 }}
      >
        <div
          className="relative rounded-[2rem] overflow-hidden border shadow-2xl"
          style={{
            borderColor: `${themeColors.border}80`,
            background: `linear-gradient(135deg, ${themeColors.cardBg}, ${themeColors.bg})`,
            boxShadow: `0 30px 90px -40px ${
              theme === "dark" ? "rgba(0,0,0,0.75)" : "rgba(0,0,0,0.18)"
            }`,
          }}
        >
          {/* Frame top bar */}
          <div
            className="absolute top-4 left-4 right-4 z-10 flex items-center justify-between"
            style={{ pointerEvents: "none" }}
          >
            <div className="flex items-center gap-2 opacity-70">
              <span className="w-2.5 h-2.5 rounded-full bg-red-400/70" />
              <span className="w-2.5 h-2.5 rounded-full bg-yellow-400/70" />
              <span className="w-2.5 h-2.5 rounded-full bg-green-400/70" />
            </div>
            <div
              className="hidden sm:block text-xs font-medium tracking-wider"
              style={{ color: themeColors.summeryText }}
            >
              {project.subtitle}
            </div>
          </div>

          {/* Subtle glow */}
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
              loading="lazy"
              className="w-full h-auto rounded-3xl"
              style={{
                backgroundColor: themeColors.bg,
                border: `1px solid ${themeColors.border}80`,
              }}
            />
          </div>
        </div>
      </motion.div>

      {/* Content */}
      <motion.div className="w-full lg:w-[42%]" variants={premiumItemReveal}>
        <div className="max-w-xl">
          <div
            className="text-xs tracking-[0.2em] font-semibold mb-4"
            style={{ color: themeColors.secondary }}
          >
            {project.category}
          </div>

          <h3
            className="text-4xl md:text-5xl font-bold leading-tight"
            style={{ color: themeColors.text }}
          >
            {project.title}
          </h3>

          <p
            className="mt-5 text-base leading-relaxed"
            style={{ color: themeColors.summeryText }}
          >
            {project.description}
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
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

          <div className="mt-8 flex items-center gap-3">
            <motion.button
              onClick={() => navigateToProject(project.slug)}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-sm font-semibold transition-all duration-300 border"
              style={{
                backgroundColor: themeColors.primaryColor,
                color: themeColors.cardBg,
                borderColor: `${themeColors.primaryColor}66`,
                cursor: "pointer",
                boxShadow: `0 10px 30px -16px ${themeColors.primaryColor}`,
              }}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              VIEW CASE STUDY <FiArrowUpRight />
            </motion.button>

            <motion.button
              onClick={() => open(project.githubRepo)}
              disabled={!isValidLink(project.githubRepo)}
              className="w-11 h-11 rounded-full border flex items-center justify-center transition-all duration-300"
              style={{
                backgroundColor: `${themeColors.cardBg}66`,
                borderColor: `${themeColors.border}80`,
                color: themeColors.text,
                cursor: isValidLink(project.githubRepo) ? "pointer" : "not-allowed",
                opacity: isValidLink(project.githubRepo) ? 1 : 0.55,
              }}
              whileHover={
                isValidLink(project.githubRepo)
                  ? { y: -2, borderColor: project.projectColor }
                  : undefined
              }
              whileTap={isValidLink(project.githubRepo) ? { scale: 0.96 } : undefined}
              aria-label="View GitHub repository"
              title="GitHub"
            >
              <FiGithub />
            </motion.button>

            <motion.button
              onClick={() => open(project.liveDemo)}
              disabled={!isValidLink(project.liveDemo)}
              className="w-11 h-11 rounded-full border flex items-center justify-center transition-all duration-300"
              style={{
                backgroundColor: `${themeColors.cardBg}66`,
                borderColor: `${themeColors.border}80`,
                color: themeColors.text,
                cursor: isValidLink(project.liveDemo) ? "pointer" : "not-allowed",
                opacity: isValidLink(project.liveDemo) ? 1 : 0.55,
              }}
              whileHover={
                isValidLink(project.liveDemo)
                  ? { y: -2, borderColor: project.projectColor }
                  : undefined
              }
              whileTap={isValidLink(project.liveDemo) ? { scale: 0.96 } : undefined}
              aria-label="View live demo"
              title="Live"
            >
              <FiLink />
            </motion.button>
          </div>
        </div>
      </motion.div>
    </motion.article>
  );
};

const ProjectTimeline = () => {
  const { themeColors, theme } = useSelector((state) => state.themeReducer);

  return (
    <section
      id="projects"
      className="relative py-20 overflow-hidden"
      style={{ backgroundColor: themeColors.bg }}
    >
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {projects.map((project, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full opacity-10"
            style={{
              backgroundColor: project.projectColor,
              width: `${Math.random() * 300 + 100}px`,
              height: `${Math.random() * 300 + 100}px`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              filter: "blur(60px)",
            }}
            animate={{
              x: [0, Math.random() * 100 - 50],
              y: [0, Math.random() * 100 - 50],
            }}
            transition={{
              duration: Math.random() * 30 + 20,
              repeat: Infinity,
              repeatType: "reverse",
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      <div className="max-w-screen-xl mx-auto px-4 relative z-10">
        {/* Section header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: "-50px" }}
        >
          <motion.h2
            className="text-4xl md:text-5xl font-bold inline-block px-6 py-2 relative z-10"
            style={{
              color: themeColors.primaryColor,
              backgroundColor: themeColors.bg,
            }}
            whileHover={{ scale: 1.02 }}
          >
            <span className="relative z-10">Latest Works</span>
            <motion.span
              className="absolute bottom-0 left-0 right-0 h-1 mx-auto"
              style={{ backgroundColor: themeColors.primaryColor }}
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              transition={{ delay: 0.2, duration: 0.6 }}
            />
          </motion.h2>
        </motion.div>

        {/* Projects */}
        <motion.div
          className="space-y-20 sm:space-y-28"
          variants={premiumSectionStagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {projects.map((project, index) => (
            <LatestWorkCard
              key={project.title}
              project={project}
              index={index}
              themeColors={themeColors}
              theme={theme}
            />
          ))}
        </motion.div>
      </div>

      {/*Note for Read... */}
      <motion.div
        className="max-w-2xl mx-auto mt-20 px-6 relative group"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        viewport={{ once: true, margin: "-50px" }}
      >
        <div
          className="absolute inset-0 rounded-xl pointer-events-none"
          style={{
            backgroundColor: themeColors.cardBg,
            border: `1px solid ${themeColors.borderLight}`,
            boxShadow: `0 4px 20px ${themeColors.shadow}`,
            opacity: 0.7,
          }}
        />

        <div className="relative z-10 p-6 md:p-8">
          <div className="flex items-start gap-4">
            {/* <div
              className="flex-shrink-0 mt-1 w-3 h-3 rounded-full"
              style={{ backgroundColor: themeColors.accentGold }}
            /> */}

            <div>
              <motion.p
                className="text-lg md:text-xl leading-relaxed"
                style={{ color: themeColors.text }}
                whileHover={{
                  x: 4,
                  transition: { duration: 0.3 },
                }}
              >
                <span
                  className="font-bold"
                  style={{ color: themeColors.primaryColor }}
                >
                  Project Selection:{" "}
                </span>
                During my learning journey, I built several practice projects
                including{" "}
                <span
                  className="font-medium"
                  style={{ color: themeColors.accentBlue }}
                >
                  calculator
                </span>
                ,{" "}
                <span
                  className="font-medium"
                  style={{ color: themeColors.accentBlue }}
                >
                  pet veterinary website
                </span>
                ,{" "}
                <span
                  className="font-medium"
                  style={{ color: themeColors.accentBlue }}
                >
                  website clones
                </span>
                , and{" "}
                <span
                  className="font-medium"
                  style={{ color: themeColors.accentBlue }}
                >
                  many more
                </span>{" "}
                to sharpen my skills. The projects shown above represent my{" "}
                <span
                  className="font-semibold"
                  style={{ color: themeColors.accentGreen }}
                >
                  best work
                </span>{" "}
                — fully designed and developed from scratch, showcasing complete{" "}
                <span
                  className="font-semibold"
                  style={{ color: themeColors.accentGold }}
                >
                  UI/UX ownership
                </span>{" "}
                and{" "}
                <span
                  className="font-semibold"
                  style={{ color: themeColors.accentGold }}
                >
                  project building logic
                </span>
                .
              </motion.p>

              <motion.div
                className="mt-6 pt-4 flex flex-wrap items-center justify-between gap-4 border-t"
                style={{ borderColor: themeColors.borderLight }}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
              >
                <div className="flex items-center gap-2">
                  <div
                    className="w-2 h-2 rounded-full animate-pulse"
                    style={{ backgroundColor: themeColors.accentRed }}
                  />
                  <span
                    className="text-xs uppercase tracking-wider"
                    style={{ color: themeColors.summeryText }}
                  >
                    Currently Mastering
                  </span>
                </div>

                <div
                  className="px-3 py-1 rounded-full text-xs font-medium"
                  style={{
                    backgroundColor: themeColors.cardSecondary,
                    color: themeColors.secondary,
                    border: `1px solid ${themeColors.border}`,
                  }}
                >
                  Next.js + TanStack Query + Docker
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default ProjectTimeline;
