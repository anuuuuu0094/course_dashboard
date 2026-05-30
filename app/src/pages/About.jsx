import { motion } from "framer-motion";

import { pageVariants } from "../animations/pageVariants";

import AboutHero from "../components/about/AboutHero";

import MissionSection from "../components/about/MissionSection";

import FeaturesSection from "../components/about/FeaturesSection";

import TechStackSection from "../components/about/TechStackSection";

import CTASection from "../components/home/CTASection";

import SectionDivider from "../components/ui/SectionDivider";

import WhyChooseUs from "../components/about/WhyChooseUs";

import AchievementStats from "../components/about/AchievementStats";

import DeveloperVision from "../components/about/DeveloperVision";

function About() {
  return (
    <motion.div
      variants={pageVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      className="min-h-screen overflow-hidden bg-white text-black transition-colors duration-500 dark:bg-neutral-950 dark:text-white"
    >
      <AboutHero />

      <SectionDivider />

      <MissionSection />

      <SectionDivider />

      <FeaturesSection />

      <SectionDivider />

<WhyChooseUs />

<SectionDivider />

<AchievementStats/>

<SectionDivider />

<DeveloperVision />

      <SectionDivider />

      <TechStackSection />

      <SectionDivider />

      <CTASection />
    </motion.div>
  );
}

export default About;