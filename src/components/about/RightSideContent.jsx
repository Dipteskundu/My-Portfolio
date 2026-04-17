import React, { memo } from "react";
import { useSelector } from "react-redux";

function RightSideContent() {
  const { themeColors } = useSelector((state) => state.themeReducer);

  const approachCards = [
    {
      icon: "🧠",
      title: "Analytical Problem Solving",
      description:
        "I enjoy breaking down complex problems into manageable solutions.",
    },
    {
      icon: "🔄",
      title: "Lifelong Learning",
      description:
        "Committed to staying updated with the latest web technologies.",
    },
  ];

  const Highlight = ({ children }) => (
    <span style={{ color: themeColors.primaryColor }}>{children}</span>
  );

  return (
    <div className="lg">
      <div>
        <div className="mb-10">
          {/* heading */}
          <h3
            className="text-3xl font-semibold mb-6"
            style={{ color: themeColors.primaryColor }}
          >
            My Development Philosophy
          </h3>

          {/* summary  */}
          <div
            className="p-6 rounded-xl"
            style={{
              backgroundColor: `${themeColors.primaryColor}08`,
              border: `1px solid ${themeColors.border}`,
            }}
          >
            <ul
              className="text-base md:text-lg leading-relaxed list-disc pl-5 space-y-3"
              style={{ color: themeColors.summeryText }}
            >
              <li>
                <Highlight>React.js, Next.js, TypeScript</Highlight>: Building
                scalable, component-driven UIs with clean separation of concerns
                and performance-focused patterns.
              </li>

              <li>
                <Highlight>REST APIs, Axios</Highlight>: Integrating APIs with
                predictable data flow and strong error/loading UX.
              </li>

              <li>
                <Highlight>TanStack Query, Redux, Context API</Highlight>:
                Managing server and client state for reliable caching,
                synchronization, and scalable app structure.
              </li>

              <li>
                <Highlight>Auth & Payments</Highlight>: Firebase Auth, JWT Auth,
                and Stripe API integration for secure flows and FinTech-relevant
                transaction experiences.
              </li>

              <li>
                <Highlight>UI & Motion</Highlight>: HTML5, CSS3, Tailwind CSS,
                and Framer Motion to create clean, responsive, accessible
                interfaces.
              </li>

              <li>
                <Highlight>Workflow & Tools</Highlight>: Git/GitHub, CI/CD
                pipelines, Jira, Postman, Vercel/Netlify, and Docker (familiar)
                for shipping confidently.
              </li>
            </ul>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {approachCards.map((card, index) => (
            <div
              key={index}
              className="p-5 rounded-lg flex flex-col"
              style={{
                backgroundColor: themeColors.bg,
                border: `1px solid ${themeColors.border}`,
              }}
            >
              <div
                className="w-12 h-12 rounded-lg mb-4 flex items-center justify-center text-2xl"
                style={{
                  backgroundColor: `${themeColors.primaryColor}15`,
                  color: themeColors.primaryColor,
                }}
              >
                {card.icon}
              </div>
              <h4
                className="text-lg font-semibold mb-2"
                style={{ color: themeColors.primaryColor }}
              >
                {card.title}
              </h4>
              <p className="text-sm" style={{ color: themeColors.summeryText }}>
                {card.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-8">
          <h4
            className="text-lg font-semibold mb-4"
            style={{ color: themeColors.primaryColor }}
          >
            Upcoming Learning Goals
          </h4>
          <div className="flex flex-wrap gap-2">
            {["Microservices-friendly UI", "FinTech-grade UX", "Testing mindset"].map(
              (item, i) => (
                <span
                  key={i}
                  className="px-3 py-1 text-xs font-medium rounded-full"
                  style={{
                    backgroundColor: `${themeColors.primaryColor}15`,
                    color: themeColors.primaryColor,
                    border: `1px solid ${themeColors.primaryColor}30`,
                  }}
                >
                  {item}
                </span>
              )
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default memo(RightSideContent);
