import { motion } from "framer-motion";

import { pageVariants } from "../animations/pageVariants";

import {
  staggerContainer,
  fadeUpItem,
} from "../animations/staggerVariants";

import HeroSection from "../components/home/HeroSection";

import StatsSection from "../components/home/StatsSection";

import FeaturedCourses from "../components/home/FeaturedCourses";

import CTASection from "../components/home/CTASection";

import SectionDivider from "../components/ui/SectionDivider";

import WhyChooseUs from "../components/home/WhyChooseUs";

function Home() {
  return (
    <motion.div
      variants={pageVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      className="overflow-hidden bg-white text-black transition-colors duration-500 dark:bg-neutral-950 dark:text-white"
    >
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
      >
        <motion.div variants={fadeUpItem}>
          <HeroSection />
        </motion.div>

            <SectionDivider/>

            {/* <br /> */}
            {/* <br /> */}

        <motion.div variants={fadeUpItem}>
          <StatsSection />
        </motion.div>

        {/* <br /> */}
        {/* <br /> */}

            <SectionDivider/>


        <motion.div variants={fadeUpItem}>
          <FeaturedCourses />
        </motion.div>

            {/* <br /> */}
            {/* <br /> */}
            <SectionDivider/>

<motion.div variants={fadeUpItem}>
          <WhyChooseUs/>
        </motion.div>

            <SectionDivider/>
            {/* <br /> */}
            {/* <br /> */}
        <motion.div variants={fadeUpItem}>
          <CTASection />
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

export default Home;