import { useEffect, useState } from "react";

import { useLocation } from "react-router-dom";

import {
  AnimatePresence,
} from "framer-motion";

import IntroLoader from "../components/loaders/IntroLoader";

import MainLayout from "../layouts/MainLayout";

import AppRoutes from "./routes/AppRoutes";

import Lenis from "lenis";

import ScrollToTop from "../components/common/ScrollToTop";

function App() {
  const [loading, setLoading] =
    useState(true);

  const location = useLocation();

  // Loader effect
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2800);

    return () => clearTimeout(timer);
  }, []);

  // Lenis smooth scroll effect
  useEffect(() => {
    const lenis = new Lenis({
      smoothWheel: true,
      duration: 1.2,
    });

    function raf(time) {
      lenis.raf(time);

      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  if (loading) {
    return <IntroLoader />;
  }

  return (
    <>
      <ScrollToTop />

      <MainLayout>
        <AnimatePresence mode="wait">
          <div key={location.pathname}>
            <AppRoutes />
          </div>
        </AnimatePresence>
      </MainLayout>
    </>
  );
}

export default App;