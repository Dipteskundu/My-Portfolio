import React, { memo } from "react";
import { useSelector } from "react-redux";
import { motion } from "framer-motion";
import { experience } from "../../data/myInfo.json";
import ExperienceCard from "./ExperienceCard";
import SectionHeader from "../SectionHeader";
import { premiumSectionStagger } from "../../utils/scrollReveal";

const Experiences = () => {
  const { themeColors } = useSelector((state) => state.themeReducer);

  return (
    <section
      id="experience"
      style={{ backgroundColor: themeColors.bg }}
      className="py-16 md:py-20 px-6 md:px-10 lg:px-16"
    >
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          title="My"
          highlight="Experiences"
          subtitle="A timeline of my professional journey and the skills I've gained along the way."
        />

        <motion.div
          className="relative"
          variants={premiumSectionStagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          <div
            className="absolute left-5 top-0 bottom-0 w-1 rounded-full"
            style={{
              backgroundColor: themeColors.primaryColor,
              boxShadow: `0 0 12px ${themeColors.primaryColor}40`,
            }}
          ></div>

          <div className="space-y-10 pl-2">
            {experience.map((item, index) => (
              <ExperienceCard key={index} item={item} />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default memo(Experiences);
