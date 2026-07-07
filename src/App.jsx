import {
  Header,
  Footer,
  FloatSocialIcons,
} from "./components/index";
import { useEffect, useState } from "react";
import HomePage from "./pages/HomePage";
import ProjectDetails from "./components/projects/ProjectDetails";
import { getProjectSlugFromLocation } from "./helper/router";
import { AnimatePresence, motion } from "framer-motion";
import SmoothScrollProvider from "./components/SmoothScrollProvider";

function App() {
  const [projectSlug, setProjectSlug] = useState(() =>
    getProjectSlugFromLocation()
  );

  useEffect(() => {
    const onRouteChange = () => setProjectSlug(getProjectSlugFromLocation());
    window.addEventListener("popstate", onRouteChange);
    return () => window.removeEventListener("popstate", onRouteChange);
  }, []);

  return (
    <>
      <SmoothScrollProvider />
      <Header />
      <AnimatePresence mode="wait">
        {projectSlug ? (
          <motion.main
            key={`project:${projectSlug}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <ProjectDetails slug={projectSlug} />
          </motion.main>
        ) : (
          <motion.main
            key="home"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <HomePage />
          </motion.main>
        )}
      </AnimatePresence>
      <Footer />
      <FloatSocialIcons />
    </>
  );
}

export default App;
