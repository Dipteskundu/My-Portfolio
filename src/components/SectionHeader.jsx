import { motion } from "framer-motion";
import { useSelector } from "react-redux";

const SectionHeader = ({ title, subtitle, highlight, align = "center" }) => {
  const { themeColors } = useSelector((state) => state.themeReducer);

  const alignmentClasses = {
    center: "text-center mx-auto",
    left: "text-left mr-auto",
  };

  const containerVariants = {
    hidden: { opacity: 0, y: 18 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1], staggerChildren: 0.08 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
  };

  return (
    <motion.div
      className={`mb-16 ${alignmentClasses[align]} max-w-3xl`}
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
    >
      <motion.h2
        className={`text-4xl md:text-5xl font-bold mb-4`}
        style={{ color: themeColors.text }}
        variants={itemVariants}
      >
        {title}{" "}
        {highlight && (
          <span
            className="inline-block font-bold"
            style={{
              backgroundImage: `linear-gradient(90deg, ${themeColors.primaryColor}, ${themeColors.secondary})`,
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              color: "transparent", // fallback
            }}
          >
            {highlight}
          </span>
        )}
      </motion.h2>

      <motion.div
        className={`w-24 h-1.5 rounded-full relative overflow-hidden ${
          align === "left" ? "mx-0" : "mx-auto"
        }`}
        variants={itemVariants}
      >
        <motion.div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(90deg, ${themeColors.primaryColor}, ${themeColors.secondary})`,
            boxShadow: `0 0 12px ${themeColors.primaryColor}80`,
          }}
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, margin: "-120px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        />
        <motion.div
          className="absolute inset-0 opacity-40"
          style={{
            background: `linear-gradient(90deg, transparent, ${themeColors.cardBg}66, transparent)`,
          }}
          initial={{ x: "-120%" }}
          whileInView={{ x: "120%" }}
          viewport={{ once: true, margin: "-120px" }}
          transition={{ duration: 1.6, ease: "easeInOut", delay: 0.2 }}
        />
      </motion.div>

      {subtitle && (
        <motion.p
          className="text-lg mt-6"
          style={{ color: themeColors.summeryText }}
          variants={itemVariants}
        >
          {subtitle}
        </motion.p>
      )}
    </motion.div>
  );
};

export default SectionHeader;
