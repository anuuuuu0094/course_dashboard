import Navbar from "../components/navbar/Navbar";

import FloatingParticles from "../components/ui/FloatingParticles";

import Footer from "../components/footer/Footer";

import CustomCursor from "../components/ui/CustomCursor";

import GradientOrbs from "../components/ui/GradientOrbs";

function MainLayout({ children }) {
  return (
    <div className="relative min-h-screen overflow-hidden bg-neutral-950 text-white transition-colors duration-500 dark:bg-neutral-950 dark:text-white">

      <GradientOrbs/>

      <CustomCursor/>

      <FloatingParticles />

      <Navbar />

      <main>{children}</main>

      <Footer/>

    </div>
  );
}

export default MainLayout;