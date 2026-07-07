import React, { memo } from "react";
import { useSelector } from "react-redux";
import { motion } from "framer-motion";
import { premiumCardReveal } from "../../utils/scrollReveal";

function ExperienceCard({ item }) {
  const { themeColors } = useSelector((state) => state.themeReducer);

  return (
    <motion.div
      className="flex relative pl-14"
      variants={premiumCardReveal}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3, margin: "-80px" }}
    >
      <motion.div
        className="absolute left-0 w-10 h-10 rounded-full flex items-center justify-center text-xl z-10"
        style={{
          backgroundColor: themeColors.bg,
          border: `3px solid ${themeColors.primaryColor}`,
          boxShadow: `0 0 0 4px ${themeColors.bg}`,
          color: themeColors.primaryColor,
        }}
        whileHover={{
          scale: 1.2,
          boxShadow: `0 0 0 4px ${themeColors.bg}, 0 0 15px ${themeColors.primaryColor}4D`,
        }}
      >
        {item.icon}
      </motion.div>

      <motion.div
        className="w-full"
        whileHover={{ scale: 1.01 }}
        transition={{ duration: 0.2 }}
      >
        <div
          className="p-5 rounded-lg transition-all duration-300"
          style={{
            backgroundColor: themeColors.cardBg,
            border: `1px solid ${themeColors.border}`,
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.borderColor = `${themeColors.primaryColor}60`;
            e.currentTarget.style.boxShadow = `0 8px 32px ${themeColors.primaryColor}20`;
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = themeColors.border;
            e.currentTarget.style.boxShadow = "none";
          }}
        >
          <h4
            className="text-xl font-semibold mb-2"
            style={{ color: themeColors.text }}
          >
            {item.title}
          </h4>
          <p
            className="text-sm mb-2 flex items-center"
            style={{ color: themeColors.summeryText }}
          >
            <svg
              className="w-5 h-5 mr-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              style={{ color: themeColors.primaryColor }}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
              ></path>
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
              ></path>
            </svg>
            {item.location}
          </p>

          <span
            className="inline-block px-3 py-1 text-xs font-semibold rounded-full mb-3"
            style={{
              backgroundColor: `${themeColors.primaryColor}15`,
              color: themeColors.primaryColor,
              border: `1px solid ${themeColors.primaryColor}30`,
            }}
          >
            {item.duration}
          </span>

          {item.description && (
            <ul
              className="text-sm space-y-2"
              style={{ color: themeColors.summeryText }}
            >
              {item.description.map((point, i) => (
                <li key={i} className="flex items-start">
                  <span
                    className="mr-2 mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0"
                    style={{ backgroundColor: themeColors.primaryColor }}
                  ></span>
                  {point}
                </li>
              ))}
            </ul>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}

export default memo(ExperienceCard);
