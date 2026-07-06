import HeroSection from "@/components/HeroSection";
import EngineSection from "@/components/EngineSection";
import CinematicScrollWrapper from "@/components/CinematicScrollWrapper";
import ParallaxWallSection from "@/components/ParallaxWallSection";

export default function Home() {
  return (
    <main className="w-full bg-[#050b14] min-h-screen font-tajawal">
      <CinematicScrollWrapper 
        hero={<HeroSection />}
        engine={<EngineSection />}
      />
      
      {/* The Parallax Wall Section */}
      <ParallaxWallSection />
      
      {/* Rest of the page follows here - Normal scrolling resumes */}
      <section className="w-full h-screen bg-[#050b14] flex flex-col items-center justify-center relative z-10 border-t border-white/5 shadow-[0_-30px_50px_rgba(0,0,0,0.5)]">
        <div className="text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 font-tajawal">الخدمات الإلكترونية</h2>
          <p className="text-gray-400 text-lg font-medium">هذه المساحة مخصصة لشبكة الخدمات الخاصة بك</p>
        </div>
      </section>
    </main>
  );
}
