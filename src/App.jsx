import { Fragment, lazy, Suspense, useCallback, useEffect, useState } from "react";
import { AnimatePresence, MotionConfig } from "framer-motion";
import { BrowserRouter, Route, Routes, useLocation, useNavigationType } from "react-router-dom";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import HelloIntro from "./components/HelloIntro";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import GitHubActivity from "./components/GitHubActivity";
import Contact from "./components/Contact";
import Resume from "./components/Resume";
import Footer from "./components/Footer";
import { CollectionPage, NotFound, ProjectPage } from "./pages/ProjectPages";
import { collections, projects } from "./projectData";
import { name } from "./profile";

const applications = [
  [projects.interest, collections.utilities, "/projects/calculators", lazy(() => import("./pages/calculators/CalculatorPage"))],
  [projects.converter, collections.utilities, "/projects/converter", lazy(() => import("./pages/UnitConverter"))],
  [projects.weather, collections.utilities, "/projects/weather", lazy(() => import("./pages/WeatherPage"))],
  [projects.tic, collections.games, "/projects/tic-tac-toe", lazy(() => import("./pages/TicTacToe/TicTacToePage"))],
  [projects.housie, collections.games, "/projects/housie", lazy(() => import("./pages/housie"))],
  [projects.todo, null, null, lazy(() => import("./pages/TodoPage"))],
];

const titles = new Map([
  ...Object.values(collections).map((item) => [item.path, item.title]),
  ...applications.flatMap(([project, , legacy]) => [project.path, legacy].filter(Boolean).map((path) => [path, project.title])),
]);

function PageNavigation() {
  const { key, pathname, hash } = useLocation();
  const navigationType = useNavigationType();
  useEffect(() => {
    const path = pathname.replace(/\/$/, "") || "/";
    document.title = path === "/" ? `${name} | Python Full Stack Developer` : `${titles.get(path) || "Page not found"} | ${name}`;
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView({
        behavior: navigationType === "POP" || window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
      });
    } else {
      window.scrollTo({ top: 0, behavior: "instant" });
      if (navigationType !== "POP") document.getElementById("main-content")?.focus({ preventScroll: true });
    }
  }, [key, pathname, hash, navigationType]);
  return null;
}

function Home() {
  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Projects />
      <GitHubActivity />
      <Contact />
      <Resume />
    </>
  );
}

function Portfolio() {
  const { pathname, hash } = useLocation();
  const isHomepage = pathname === "/" && !hash;
  const [showIntro, setShowIntro] = useState(isHomepage);
  const finishIntro = useCallback(() => setShowIntro(false), []);
  const [theme, setTheme] = useState(() => localStorage.getItem("theme") === "light" ? "light" : "dark");
  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    localStorage.setItem("theme", theme);
  }, [theme]);

  return (
    <AnimatePresence mode="wait">
      {showIntro && isHomepage ? <HelloIntro key="intro" onFinish={finishIntro} /> : (
        <Fragment key="portfolio">
          <PageNavigation />
          <a className="skip-link" href="#main-content">Skip to content</a>
          <Navbar theme={theme} setTheme={setTheme} />
          <main id="main-content" tabIndex={-1}>
            <Routes>
              <Route path="/" element={<Home />} />
              {Object.values(collections).map((collection) => <Route key={collection.path} path={collection.path} element={<CollectionPage collection={collection} />} />)}
              {applications.flatMap(([project, collection, legacy, Application]) =>
                [project.path, legacy].filter(Boolean).map((path) => (
                  <Route key={path} path={path} element={
                    <ProjectPage project={project} collection={collection}>
                      <Suspense fallback={<p className="app-loading" role="status">Loading application…</p>}><Application key={project.path} /></Suspense>
                    </ProjectPage>
                  } />
                )),
              )}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
          <Footer />
        </Fragment>
      )}
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <MotionConfig reducedMotion="user">
        <Portfolio />
      </MotionConfig>
    </BrowserRouter>
  );
}
