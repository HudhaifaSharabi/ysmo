import React from 'react';
import { ShieldCheck, Scale, FileText, Activity } from 'lucide-react';

export default function EngineSection() {
  return (
    <section 
      id="engine-section" 
      className="absolute top-0 left-0 w-full h-screen overflow-hidden flex items-center justify-center pointer-events-auto"
      dir="rtl"
      style={{ zIndex: 50, transform: 'translateY(100%)' }}
    >
      {/* Light Frosted Glass Wipe */}
      <div className="absolute inset-0 bg-white/70 backdrop-blur-3xl border-t border-white/50 glass-wipe-bg shadow-[0_-30px_50px_rgba(0,0,0,0.1)]"></div>

      {/* SVG Neon Lines (DrawSVG Simulation for the Network) */}
      <div className="absolute inset-0 z-0 pointer-events-none flex items-center justify-center">
        <svg className="w-full h-full absolute" preserveAspectRatio="none" viewBox="0 0 1440 800">
          <defs>
            <linearGradient id="neonGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#3b82f6" stopOpacity="1" />
              <stop offset="50%" stopColor="#eab308" stopOpacity="1" />
              <stop offset="100%" stopColor="#22c55e" stopOpacity="1" />
            </linearGradient>
            <filter id="neonGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="6" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          <path
            className="neon-line-path"
            d="M -100 400 C 300 400, 300 600, 720 600 C 1140 600, 1140 400, 1540 400"
            fill="none"
            stroke="url(#neonGrad)"
            strokeWidth="4"
            strokeDasharray="1500"
            strokeDashoffset="1500"
            filter="url(#neonGlow)"
            strokeLinecap="round"
          />
          <path
            className="neon-line-path"
            d="M 1540 500 C 1200 500, 1200 300, 720 300 C 240 300, 240 500, -100 500"
            fill="none"
            stroke="url(#neonGrad)"
            strokeWidth="2"
            strokeDasharray="1500"
            strokeDashoffset="1500"
            opacity="0.5"
          />
        </svg>
      </div>

      {/* Floating Background Metrics */}
      <div className="absolute inset-0 flex items-center justify-between px-10 md:px-32 opacity-20 pointer-events-none z-0">
        <span className="engine-metric-left text-[15vw] font-black text-gray-400 drop-shadow-sm">+50k</span>
        <span className="engine-metric-right text-[15vw] font-black text-gray-400 drop-shadow-sm">100%</span>
      </div>

      <div className="relative z-10 w-full max-w-[1400px] px-8 flex flex-col items-center justify-center h-full pt-20 pb-16">
        
        {/* Title */}
        <div className="engine-title-container text-center mb-16 opacity-0" style={{ transform: 'translateY(40px)' }}>
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-black text-gray-900 mb-6 font-tajawal drop-shadow-sm">
            معايير عالمية، <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-500 to-yellow-600">بتنفيذ مؤسسي.</span>
          </h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed font-medium">
            منظومة متكاملة تدير تعقيدات الجودة، الفحص، والمطابقة، لنضمن لك تجارة آمنة ومطابقة لأعلى المواصفات القياسية.
          </p>
        </div>

        {/* Anti-Gravity Cards */}
        <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 flex-1 max-h-[400px]" style={{ perspective: '1500px' }}>
          
          {/* Card 1 */}
          <div className="engine-card relative p-8 rounded-[2rem] bg-white/80 border border-white backdrop-blur-xl flex flex-col gap-6 shadow-[0_20px_50px_-15px_rgba(0,0,0,0.1)] opacity-0 hover:bg-white transition-colors duration-300 hover:shadow-[0_30px_60px_-15px_rgba(0,0,0,0.15)]" style={{ transform: 'translateZ(-1000px)' }}>
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-50 to-blue-100 border border-blue-200 flex items-center justify-center text-blue-600 shadow-inner">
              <ShieldCheck size={32} />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3 tracking-tight">الإفراج والمطابقة</h3>
              <p className="text-gray-600 text-sm leading-relaxed font-medium">
                تسريع وتيرة الإفراج الجمركي للسلع الواردة والمصدرة بعد التحقق من مطابقتها للمواصفات المعتمدة، لضمان استمرارية أعمالك بلا توقف.
              </p>
            </div>
          </div>

          {/* Card 2 */}
          <div className="engine-card relative p-8 rounded-[2rem] bg-white/80 border border-white backdrop-blur-xl flex flex-col gap-6 shadow-[0_20px_50px_-15px_rgba(0,0,0,0.1)] opacity-0 hover:bg-white transition-colors duration-300 hover:shadow-[0_30px_60px_-15px_rgba(0,0,0,0.15)]" style={{ transform: 'translateZ(-1000px)' }}>
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-yellow-50 to-yellow-100 border border-yellow-200 flex items-center justify-center text-yellow-600 shadow-inner">
              <Scale size={32} />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3 tracking-tight">الرقابة على المعادن</h3>
              <p className="text-gray-600 text-sm leading-relaxed font-medium">
                فحص ودمغ الذهب والمجوهرات لضمان مطابقة العيارات القانونية، وحماية الأسواق من التلاعب عبر أنظمة متطورة.
              </p>
            </div>
          </div>

          {/* Card 3 */}
          <div className="engine-card relative p-8 rounded-[2rem] bg-white/80 border border-white backdrop-blur-xl flex flex-col gap-6 shadow-[0_20px_50px_-15px_rgba(0,0,0,0.1)] opacity-0 hover:bg-white transition-colors duration-300 hover:shadow-[0_30px_60px_-15px_rgba(0,0,0,0.15)]" style={{ transform: 'translateZ(-1000px)' }}>
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-green-50 to-green-100 border border-green-200 flex items-center justify-center text-green-600 shadow-inner">
              <Activity size={32} />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3 tracking-tight">المقاييس والمعايرة</h3>
              <p className="text-gray-600 text-sm leading-relaxed font-medium">
                التحقق الدوري من دقة أدوات الوزن والقياس في الأسواق المحلية والقطاعات الصناعية لضمان العدالة والشفافية.
              </p>
            </div>
          </div>

          {/* Card 4 */}
          <div className="engine-card relative p-8 rounded-[2rem] bg-white/80 border border-white backdrop-blur-xl flex flex-col gap-6 shadow-[0_20px_50px_-15px_rgba(0,0,0,0.1)] opacity-0 hover:bg-white transition-colors duration-300 hover:shadow-[0_30px_60px_-15px_rgba(0,0,0,0.15)]" style={{ transform: 'translateZ(-1000px)' }}>
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-50 to-purple-100 border border-purple-200 flex items-center justify-center text-purple-600 shadow-inner">
              <FileText size={32} />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3 tracking-tight">المواصفات القياسية</h3>
              <p className="text-gray-600 text-sm leading-relaxed font-medium">
                إعداد وتطوير وتحديث المواصفات القياسية للسلع والمنتجات بما يتواكب مع التطورات التكنولوجية ومتطلبات السوق.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
