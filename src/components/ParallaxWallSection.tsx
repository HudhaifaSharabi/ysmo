"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ShieldCheck, Target, Zap, Server, Shield, Globe, Award, Database, Activity } from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function ParallaxWallSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Ref array for our 7 columns
  const colsRef = useRef<(HTMLDivElement | null)[]>([]);

  useGSAP(() => {
    // Array of speeds for the 7 columns to create a deep parallax effect
    const yPercents = [-50, -80, -20, -60, -70, -10, -40];
    const initialY = [0, 0, 0, 0, 0, 0, 0]; // Start exactly at their initial layout position

    colsRef.current.forEach((col, index) => {
      if (!col) return;
      
      gsap.fromTo(
        col,
        { yPercent: initialY[index] },
        {
          yPercent: yPercents[index],
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top top", // Starts EXACTLY when the section hits the top of viewport
            end: "bottom top", 
            scrub: 1, 
          }
        }
      );
    });

  }, { scope: containerRef });

  return (
    <section 
      ref={containerRef}
      // -mt-[1px] and relative z-20 prevent the black background of page.tsx from bleeding through!
      className="relative z-20 w-full h-[250vh] -mt-[1px] bg-gradient-to-b from-[#e5e7eb] via-[#eff6ff] to-[#f8fafc] overflow-hidden flex justify-center items-center"
      dir="rtl"
    >
      {/* Background Decor (Brand Colors) */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-blue-500/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-yellow-400/10 rounded-full blur-[100px] pointer-events-none"></div>

      {/* Top and Bottom Fade Masks for smooth entry/exit */}
      <div className="absolute top-0 left-0 w-full h-40 bg-gradient-to-b from-[#e5e7eb] to-transparent z-30 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-full h-64 bg-gradient-to-t from-[#f8fafc] via-[#f8fafc]/90 to-transparent z-30 pointer-events-none"></div>

      {/* SECTION TITLE */}
      <div className="absolute top-[8vh] left-1/2 -translate-x-1/2 z-40 flex flex-col items-center text-center pointer-events-none w-full px-4">
        <h2 className="text-4xl md:text-5xl font-black text-slate-800 drop-shadow-md tracking-tight mb-4">الشبكة التشغيلية المركزية</h2>
        <p className="text-lg md:text-xl text-slate-600 font-medium max-w-2xl">
          نظام مترابط يغطي كافة المنافذ والمختبرات لضمان أقصى درجات الحماية وتسهيل التجارة
        </p>
      </div>

      {/* The 3D Isometric Stage */}
      <div 
        // We moved it up and made it larger to completely fill the screen with cards
        className="absolute top-[10vh] left-1/2 w-[250vw] md:w-[200vw] h-[200vh] pointer-events-auto z-10"
        style={{ 
          transform: "translate(-50%, 0) perspective(2500px)",
        }}
      >
        {/* The Rotated Floor */}
        <div 
          className="w-full h-full grid grid-cols-7 gap-6 md:gap-8"
          style={{ 
            // Scale slightly increased to make cards look bigger on screen
            transform: "rotateX(55deg) rotateZ(-45deg) scale(1.05)",
            transformStyle: "preserve-3d"
          }}
        >
          {/* COLUMN 1: Far Far Right (DECORATIVE) - Added more cards and height */}
          <div ref={el => { colsRef.current[0] = el; }} className="flex flex-col gap-6 md:gap-8 mt-40 opacity-40">
             <IsoCard image="https://images.unsplash.com/photo-1541889815049-74f0c43caaf5?q=80&w=2070&auto=format&fit=crop" title="الرقابة في الموانئ" icon={<Shield className="text-blue-600" size={28} />} height="h-[400px]" />
             <IsoCard image="https://images.unsplash.com/photo-1581092334651-ddf26d9a09d0?q=80&w=2070&auto=format&fit=crop" title="معايرة الأوزان" icon={<Zap className="text-yellow-600" size={28} />} height="h-[350px]" />
             <IsoCard image="https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?q=80&w=2070&auto=format&fit=crop" title="استراتيجيات" icon={<Globe className="text-blue-600" size={28} />} height="h-[400px]" />
             <IsoCard image="https://images.unsplash.com/photo-1616423641403-f36551b933d7?q=80&w=2070&auto=format&fit=crop" title="أعلى المقاييس" icon={<ShieldCheck className="text-yellow-600" size={28} />} height="h-[350px]" />
          </div>

          {/* COLUMN 2: Far Right (DECORATIVE) */}
          <div ref={el => { colsRef.current[1] = el; }} className="flex flex-col gap-6 md:gap-8 mt-10 opacity-70">
            <IsoCard image="https://images.unsplash.com/photo-1581092334651-ddf26d9a09d0?q=80&w=2070&auto=format&fit=crop" title="معايرة الأوزان" icon={<Zap className="text-yellow-600" size={28} />} height="h-[450px]" />
            <IsoCard image="https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?q=80&w=2070&auto=format&fit=crop" title="استراتيجيات" icon={<Globe className="text-blue-600" size={28} />} height="h-[350px]" />
            <IsoCard image="https://images.unsplash.com/photo-1616423641403-f36551b933d7?q=80&w=2070&auto=format&fit=crop" title="أعلى المقاييس" icon={<ShieldCheck className="text-yellow-600" size={28} />} height="h-[400px]" />
            <IsoCard image="https://images.unsplash.com/photo-1541889815049-74f0c43caaf5?q=80&w=2070&auto=format&fit=crop" title="الرقابة في الموانئ" icon={<Shield className="text-blue-600" size={28} />} height="h-[300px]" />
          </div>

          {/* COLUMN 3: CORE CONTENT LEFT */}
          <div ref={el => { colsRef.current[2] = el; }} className="flex flex-col gap-6 md:gap-8 -mt-20">
            <IsoCard image="https://images.unsplash.com/photo-1532094349884-543bc11b234d?q=80&w=2070&auto=format&fit=crop" title="تطوير الأنظمة" icon={<Activity className="text-yellow-600" size={28} />} height="h-[350px]" />
            <IsoCard image="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2070&auto=format&fit=crop" title="مختبرات الهيئة" icon={<Server className="text-blue-600" size={28} />} height="h-[450px]" />
            <IsoTextCard title="رقابة صارمة" desc="نظام تتبع وإدارة عمليات يمنع التجاوزات." icon={<ShieldCheck className="text-blue-600" size={40} />} height="h-[350px]" />
            <IsoCard image="https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=1470&auto=format&fit=crop" title="تدريب مستمر" icon={<Globe className="text-blue-600" size={28} />} height="h-[400px]" />
            <IsoCard image="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop" title="الاعتماد الوطني" icon={<Award className="text-emerald-600" size={28} />} height="h-[350px]" />
          </div>

          {/* COLUMN 4: CORE CONTENT CENTER */}
          <div ref={el => { colsRef.current[3] = el; }} className="flex flex-col gap-6 md:gap-8 mt-0">
            <IsoCard image="https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?q=80&w=2070&auto=format&fit=crop" title="استراتيجيات" icon={<Globe className="text-blue-600" size={28} />} height="h-[300px]" />
            <IsoTextCard title="100% شفافية" desc="لوحة تحكم لمتابعة المعاملات فورياً." icon={<Target className="text-purple-600" size={40} />} height="h-[350px]" extraClasses="border-purple-200 bg-purple-50" />
            <IsoCard image="https://images.unsplash.com/photo-1616423640778-28d1b53229bd?q=80&w=2070&auto=format&fit=crop" title="فحص المعادن" icon={<Award className="text-yellow-600" size={28} />} height="h-[450px]" />
            <IsoTextCard title="+50 مختبراً" desc="شبكة مختبرات قياسية بأحدث التقنيات." icon={<Server className="text-emerald-600" size={40} />} height="h-[350px]" />
            <IsoCard image="https://images.unsplash.com/photo-1541889815049-74f0c43caaf5?q=80&w=2070&auto=format&fit=crop" title="الرقابة في الموانئ" icon={<Shield className="text-blue-600" size={28} />} height="h-[400px]" />
          </div>

          {/* COLUMN 5: CORE CONTENT RIGHT */}
          <div ref={el => { colsRef.current[4] = el; }} className="flex flex-col gap-6 md:gap-8 -mt-10">
             <IsoCard image="https://images.unsplash.com/photo-1616423641403-f36551b933d7?q=80&w=2070&auto=format&fit=crop" title="أعلى المقاييس" icon={<ShieldCheck className="text-yellow-600" size={28} />} height="h-[350px]" />
             <IsoCard image="https://images.unsplash.com/photo-1532094349884-543bc11b234d?q=80&w=2070&auto=format&fit=crop" title="تطوير الأنظمة" icon={<Activity className="text-yellow-600" size={28} />} height="h-[400px]" />
             <IsoTextCard title="15+ نظام آلي" desc="يربط المنافذ والإدارات وفرق الفحص." icon={<Database className="text-blue-600" size={40} />} height="h-[350px]" />
             <IsoCard image="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop" title="الاعتماد الوطني" icon={<Award className="text-emerald-600" size={28} />} height="h-[450px]" />
             <IsoCard image="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2070&auto=format&fit=crop" title="مختبرات الهيئة" icon={<Server className="text-blue-600" size={28} />} height="h-[350px]" />
          </div>

          {/* COLUMN 6: Far Left (DECORATIVE) */}
          <div ref={el => { colsRef.current[5] = el; }} className="flex flex-col gap-6 md:gap-8 mt-24 opacity-70">
            <IsoCard image="https://images.unsplash.com/photo-1616423641403-f36551b933d7?q=80&w=2070&auto=format&fit=crop" title="أعلى المقاييس" icon={<ShieldCheck className="text-yellow-600" size={28} />} height="h-[400px]" />
            <IsoCard image="https://images.unsplash.com/photo-1541889815049-74f0c43caaf5?q=80&w=2070&auto=format&fit=crop" title="الرقابة في الموانئ" icon={<Shield className="text-blue-600" size={28} />} height="h-[350px]" />
            <IsoCard image="https://images.unsplash.com/photo-1532094349884-543bc11b234d?q=80&w=2070&auto=format&fit=crop" title="تطوير الأنظمة" icon={<Activity className="text-yellow-600" size={28} />} height="h-[450px]" />
            <IsoCard image="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop" title="الاعتماد الوطني" icon={<Award className="text-emerald-600" size={28} />} height="h-[300px]" />
          </div>
          
          {/* COLUMN 7: Far Far Left (DECORATIVE) */}
          <div ref={el => { colsRef.current[6] = el; }} className="flex flex-col gap-6 md:gap-8 mt-40 opacity-40">
            <IsoCard image="https://images.unsplash.com/photo-1581092334651-ddf26d9a09d0?q=80&w=2070&auto=format&fit=crop" title="معايرة الأوزان" icon={<Zap className="text-yellow-600" size={28} />} height="h-[400px]" />
            <IsoCard image="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2070&auto=format&fit=crop" title="مختبرات الهيئة" icon={<Server className="text-blue-600" size={28} />} height="h-[350px]" />
            <IsoCard image="https://images.unsplash.com/photo-1616423640778-28d1b53229bd?q=80&w=2070&auto=format&fit=crop" title="فحص المعادن" icon={<Award className="text-yellow-600" size={28} />} height="h-[450px]" />
            <IsoCard image="https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=1470&auto=format&fit=crop" title="تدريب مستمر" icon={<Globe className="text-blue-600" size={28} />} height="h-[300px]" />
          </div>

        </div>
      </div>
    </section>
  );
}

// Sub-component: Image Card (Isometric style)
interface IsoCardProps {
  image: string;
  title: string;
  icon: React.ReactNode;
  height: string;
}

function IsoCard({ image, title, icon, height }: IsoCardProps) {
  return (
    <div 
      className={`relative w-full ${height} rounded-[2.5rem] overflow-hidden group/card transition-all duration-700 
      hover:-translate-y-4 hover:scale-[1.03] hover:shadow-[0_40px_80px_-15px_rgba(234,179,8,0.7)]
      border-8 border-white bg-white shadow-[0_15px_30px_rgba(0,0,0,0.08)] cursor-pointer`}
      style={{ transformStyle: "preserve-3d" }} // Keeps 3D crispness
    >
      {/* Background Image */}
      <img 
        src={image}
        alt={title}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover/card:scale-110"
      />
      
      {/* White Frosted Glass gradient at the bottom */}
      <div className="absolute inset-0 bg-gradient-to-t from-white via-white/70 to-transparent pointer-events-none"></div>
      
      {/* Content */}
      <div className="absolute inset-x-0 bottom-0 p-8 flex flex-col items-center text-center">
        <div className="w-16 h-16 rounded-2xl bg-white/90 backdrop-blur-md shadow-lg flex items-center justify-center mb-4 border border-white">
          {icon}
        </div>
        <h3 className="text-3xl font-black text-slate-800 drop-shadow-sm">{title}</h3>
      </div>
    </div>
  );
}

// Sub-component: Text Card (Isometric style)
interface IsoTextCardProps {
  title: string;
  desc: string;
  icon: React.ReactNode;
  height: string;
  extraClasses?: string;
}

function IsoTextCard({ title, desc, icon, height, extraClasses = "border-white bg-white" }: IsoTextCardProps) {
  return (
    <div 
      className={`relative w-full ${height} rounded-[2.5rem] overflow-hidden group/card transition-all duration-700 
      hover:-translate-y-4 hover:scale-[1.03] hover:shadow-[0_40px_80px_-15px_rgba(234,179,8,0.7)]
      border-8 shadow-[0_15px_30px_rgba(0,0,0,0.05)] cursor-pointer flex flex-col justify-center items-center text-center p-8 ${extraClasses}`}
    >
      <div className="mb-4 p-5 rounded-[1.5rem] bg-slate-50 shadow-inner border border-slate-100">{icon}</div>
      <h3 className="text-3xl font-black text-slate-800 mb-3">{title}</h3>
      <p className="text-slate-500 text-lg font-bold leading-relaxed">{desc}</p>
    </div>
  );
}
