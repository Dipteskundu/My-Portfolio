import React from "react";
import { useSelector } from "react-redux";
import { motion } from "framer-motion";
import SectionHeader from "../SectionHeader";
import EducationTimeLine from "./EducationTimeLine";
import RightSideContent from "./RightSideContent";

function AboutSection() {
  const { themeColors } = useSelector((state) => state.themeReducer);


  return (
    <section
      className="py-16 md:py-20 px-6 md:px-10 lg:px-16"
      style={{ backgroundColor: themeColors.bg }}
      id="about"
    >
      <div className="max-w-6xl mx-auto">
        <SectionHeader title={"About My"} highlight={"Journey"} />

        <div className="flex flex-col lg:flex-row gap-14">
          {/* Education Timeline (Left Side - Unchanged) */}
          <motion.div
            className="lg:w-1/2"
            initial={{ opacity: 0, x: -18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-120px" }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          >
            <EducationTimeLine />
          </motion.div>
          

          {/* Right Side - Redesigned Approach Section */}
          <motion.div
            className="lg:w-1/2"
            initial={{ opacity: 0, x: 18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-120px" }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1], delay: 0.05 }}
          >
            <RightSideContent />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
