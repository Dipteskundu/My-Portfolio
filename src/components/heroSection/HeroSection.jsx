import React from "react";
import { useSelector } from "react-redux";
import { motion } from "framer-motion";
import ScrollingImages from "./ScrollingImages";
import LeftContent from "./LeftContent";

const HeroSection = () => {
  const { themeColors } = useSelector((state) => state.themeReducer);

  return (
    <section className="relative overflow-hidden" id="home">
      <div className="relative w-full">
        <div className="w-full transition-opacity duration-500 pt-14 md:pt-16 opacity-100 z-10 pointer-events-auto">
          <div
            className="block relative isolate overflow-hidden h-full transition-all duration-300 shadow-2xl"
            style={{ backgroundColor: themeColors.bg }}
          >
            {/* Ambient gradients */}
            <div className="absolute inset-0 pointer-events-none">
              <motion.div
                className="absolute -top-40 -left-40 w-[520px] h-[520px] rounded-full blur-3xl opacity-20"
                style={{
                  background: `radial-gradient(circle, ${themeColors.primaryColor} 0%, transparent 60%)`,
                }}
                animate={{ x: [0, 30, 0], y: [0, 20, 0] }}
                transition={{ duration: 10, repeat: Infinity, repeatType: "mirror" }}
              />
              <motion.div
                className="absolute -bottom-52 -right-52 w-[620px] h-[620px] rounded-full blur-3xl opacity-15"
                style={{
                  background: `radial-gradient(circle, ${themeColors.secondary} 0%, transparent 60%)`,
                }}
                animate={{ x: [0, -30, 0], y: [0, -20, 0] }}
                transition={{ duration: 12, repeat: Infinity, repeatType: "mirror" }}
              />
            </div>

            <div className="relative mx-auto max-w-7xl py-10 md:py-14 lg:py-16 px-6 h-full flex flex-col lg:flex-row lg:items-center lg:px-8 lg:gap-10 container ">
              {/* Left Content section */}
              <motion.div
                className="w-full lg:w-1/2"
                initial={{ opacity: 0, x: -18 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              >
                <LeftContent />
              </motion.div>

              {/* Right Image Scrolling Section */}
              <motion.div
                className="w-full lg:w-1/2"
                initial={{ opacity: 0, x: 18 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.08 }}
              >
                <ScrollingImages />
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
