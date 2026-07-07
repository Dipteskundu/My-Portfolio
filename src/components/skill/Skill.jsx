import React, { useState } from "react";
import { useSelector } from "react-redux";
import { motion, AnimatePresence } from "framer-motion";
import SectionHeader from "../SectionHeader";
import {
  premiumCardReveal,
  premiumItemReveal,
  premiumSectionStagger,
} from "../../utils/scrollReveal";

const SkillsSection = () => {
  const { themeColors, theme } = useSelector((state) => state.themeReducer);
  const [hoveredTech, setHoveredTech] = useState(null);

  const techCategories = {
    frontend: {
      title: "Frontend",
      description:
        "Modern UI stack for responsive, maintainable web applications.",
      icons: [
        {
          name: "HTML5",
          src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
          tooltipColor: "#E34F26",
        },
        {
          name: "CSS3",
          src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
          tooltipColor: "#1572B6",
        },
        {
          name: "JavaScript (ES6+)",
          src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
          tooltipColor: "#F7DF1E",
        },
        {
          name: "TypeScript",
          src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
          tooltipColor: "#3178C6",
        },
        {
          name: "React.js",
          src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
          tooltipColor: "#61DAFB",
        },
        {
          name: "Next.js",
          src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg",
          tooltipColor: "#000000",
        },
        {
          name: "Tailwind CSS",
          src: "https://raw.githubusercontent.com/devicons/devicon/v2.16.0/icons/tailwindcss/tailwindcss-original.svg",
          tooltipColor: "#38B2AC",
        },
        {
          name: "Framer Motion",
          src: "https://raw.githubusercontent.com/devicons/devicon/v2.16.0/icons/framermotion/framermotion-original.svg",
          tooltipColor: "#FF0099",
        },
        {
          name: "TanStack Query",
          src: "https://raw.githubusercontent.com/TanStack/query/main/media/emblem-light.svg",
          tooltipColor: "#FF4154",
        },
        {
          name: "Redux",
          src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redux/redux-original.svg",
          tooltipColor: "#764ABC",
        },
        {
          name: "Axios",
          src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/axios/axios-plain.svg",
          tooltipColor: "#5A29E4",
        },
      ],
    },
    backend: {
      title: "Backend / DB",
      description:
        "Node.js stack, databases, authentication, and payments.",
      icons: [
        {
          name: "MongoDB",
          src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
          tooltipColor: "#47A248",
        },
        {
          name: "Express.js",
          src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg",
          tooltipColor: "#000000",
        },
        {
          name: "Node.js",
          src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
          tooltipColor: "#339933",
        },
        {
          name: "Firebase",
          src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg",
          tooltipColor: "#FFCA28",
        },
        {
          name: "Stripe",
          src: "https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/stripe.svg",
          tooltipColor: "#635BFF",
        },
        {
          name: "JWT",
          src: "https://jwt.io/img/pic_logo.svg",
          tooltipColor: "#000000",
        },
      ],
    },
    other: {
      title: "Tools & Professional Workflow",
      description:
        "Complementary tools and platforms for code quality and collaboration.",
      icons: [
        {
          name: "Git",
          src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
          tooltipColor: "#F05032",
        },
        {
          name: "GitHub",
          src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg",
          tooltipColor: "#181717",
        },
        {
          name: "Jira",
          src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jira/jira-original.svg",
          tooltipColor: "#0052CC",
        },
        {
          name: "Postman",
          src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postman/postman-original.svg",
          tooltipColor: "#FF6C37",
        },
        {
          name: "Vercel",
          src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vercel/vercel-original.svg",
          tooltipColor: "#000000",
        },
        {
          name: "Netlify",
          src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/netlify/netlify-original.svg",
          tooltipColor: "#00C7B7",
        },
      ],
    },
    soft: {
      title: "Soft Skills",
      items: [
        {
          emoji: "🧩",
          title: "Problem Solver",
        },
        {
          emoji: "🤝",
          title: "Team Collaborator",
        },
        {
          emoji: "⚡",
          title: "Fast Learner",
        },
        {
          emoji: "💬",
          title: "Clear Communicator",
        },
      ],
    },
  };

  return (
    <section
      className="py-28 px-4 sm:px-8 lg:px-12 relative overflow-hidden"
      style={{ backgroundColor: themeColors.bg }}
      id="skills"
    >
      <div className="absolute inset-0 overflow-hidden opacity-10 pointer-events-none">
        <div
          className="absolute -top-1/3 -left-1/3 w-full h-full"
          style={{
            background: `radial-gradient(circle at center, ${themeColors.primaryColor} 0%, transparent 70%)`,
          }}
        />
        <div
          className="absolute -bottom-1/3 -right-1/3 w-full h-full"
          style={{
            background: `radial-gradient(circle at center, ${themeColors.secondary} 0%, transparent 70%)`,
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <SectionHeader
          title={"Explore My"}
          highlight={"Skills"}
          subtitle={"Technologies that power my frontend development toolkit"}
        />

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
          variants={premiumSectionStagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {Object.entries(techCategories).map(([key, category]) => (
            <motion.div
              key={key}
              className="p-8 rounded-3xl relative overflow-hidden"
              style={{
                background: `${themeColors.cardBg}4D`,
                border: `1px solid ${themeColors.border}`,
                backdropFilter: "blur(16px)",
                boxShadow: `0 8px 32px ${
                  theme === "dark" ? "rgba(0, 0, 0, 0.3)" : "rgba(0, 0, 0, 0.1)"
                }`,
              }}
              variants={premiumCardReveal}
              whileHover={{ y: -5 }}
            >
              <div className="mb-6">
                <motion.h3
                  className="text-2xl font-bold mb-2"
                  style={{ color: themeColors.primaryColor }}
                  whileHover={{ x: 5 }}
                >
                  {category.title}
                </motion.h3>
                <motion.p
                  className="text-sm"
                  style={{ color: themeColors.summeryText }}
                >
                  {category.description}
                </motion.p>
              </div>

              {category.items ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {category.items.map((item) => (
                    <motion.div
                      key={item.title}
                      className="rounded-2xl border p-5"
                      style={{
                        backgroundColor: `${themeColors.cardBg}66`,
                        borderColor: `${themeColors.border}80`,
                      }}
                      variants={premiumItemReveal}
                      whileHover={{ y: -4 }}
                      transition={{ type: "spring", stiffness: 300, damping: 22 }}
                    >
                      <div className="flex items-start gap-4">
                        <div
                          className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl shrink-0"
                          style={{
                            backgroundColor: `${themeColors.primaryColor}15`,
                            border: `1px solid ${themeColors.border}`,
                          }}
                        >
                          {item.emoji}
                        </div>
                        <div>
                          <h4
                            className="font-bold"
                            style={{ color: themeColors.text }}
                          >
                            {item.title}
                          </h4>
                          <p
                            className="mt-1 text-sm leading-relaxed"
                            style={{ color: themeColors.summeryText }}
                          >
                            {item.description}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              ) : (
                <div className="grid grid-cols-4 sm:grid-cols-6 gap-4">
                  {category.icons.map((tech) => (
                    <motion.div
                      key={tech.name}
                      className="relative group flex flex-col items-center"
                      onMouseEnter={() => setHoveredTech(tech.name)}
                      onMouseLeave={() => setHoveredTech(null)}
                      variants={premiumItemReveal}
                    >
                      <motion.div
                        className="w-16 h-16 flex items-center justify-center rounded-xl relative"
                        style={{
                          backgroundColor: themeColors.cardBg,
                          border: `1px solid ${themeColors.border}`,
                        }}
                        whileHover={{
                          scale: 1.15,
                          boxShadow: `0 0 20px ${tech.tooltipColor}40`,
                        }}
                      >
                        <motion.div
                          className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100"
                          style={{
                            background: `radial-gradient(circle at center, ${tech.tooltipColor}20, transparent 70%)`,
                          }}
                          transition={{ duration: 0.3 }}
                        />

                        <img
                          src={tech.src}
                          alt={tech.name}
                          className="w-8 h-8 object-contain z-10"
                          style={{
                            filter: theme === "dark" ? "brightness(0.9)" : "none",
                          }}
                        />
                      </motion.div>

                      <AnimatePresence>
                        {hoveredTech === tech.name && (
                          <motion.div
                            className="absolute bottom-full mb-3 px-3 py-2 rounded-md text-xs font-semibold z-50"
                            style={{
                              backgroundColor: tech.tooltipColor,
                              color: "#FFFFFF",
                              boxShadow: `0 4px 12px ${tech.tooltipColor}60`,
                            }}
                            initial={{ opacity: 0, y: 10, scale: 0.9 }}
                            animate={{
                              opacity: 1,
                              y: 0,
                              scale: 1,
                              transition: {
                                type: "spring",
                                stiffness: 400,
                                damping: 20,
                              },
                            }}
                            exit={{ opacity: 0, y: 10, scale: 0.9 }}
                          >
                            {tech.name}
                            <div
                              className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-l-transparent border-r-transparent"
                              style={{
                                borderTopColor: tech.tooltipColor,
                                filter:
                                  "drop-shadow(0 2px 2px rgba(0,0,0,0.1))",
                              }}
                            />
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  ))}
                </div>
              )}
            </motion.div>
          ))}
        </motion.div>
      </div>

      <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10">
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              backgroundColor: themeColors.primaryColor,
              width: `${Math.random() * 4 + 2}px`,
              height: `${Math.random() * 4 + 2}px`,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              opacity: 0.1,
            }}
            animate={{
              y: [0, (Math.random() - 0.5) * 60],
              x: [0, (Math.random() - 0.5) * 60],
              opacity: [0.05, 0.2, 0.05],
            }}
            transition={{
              duration: Math.random() * 15 + 10,
              repeat: Infinity,
              repeatType: "reverse",
              ease: "easeInOut",
            }}
          />
        ))}
      </div>
    </section>
  );
};

export default SkillsSection;
