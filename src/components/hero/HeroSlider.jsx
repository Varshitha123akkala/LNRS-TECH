import { useEffect, useState } from "react";
import { useLanguage } from "../../context/LanguageContext";
import { translations } from "../../translations/translations";
import "./HeroSlider.css";

function HeroSlider() {
  const { language } = useLanguage();
  const t = translations[language];
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleScrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      window.lenis?.scrollTo(el, { duration: 1.2 });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen bg-white text-slate-900 flex items-center pt-24 lg:pt-0 overflow-hidden z-10"
    >
      {/* Mobile & Tablet Background Image Overlay with Zoom-Pan */}
      <div className="absolute inset-0 z-0 lg:hidden block pointer-events-none overflow-hidden">
        <div 
          className="w-full h-full hero-building-image"
          style={{
            backgroundImage: 'url("/images/glass_building.png")',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
      </div>


      {/* Background visual decorations (subtle gradients/dots) */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden z-0">
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-blue-100/40 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-cyan-100/30 rounded-full blur-[100px]" />
      </div>

      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center h-full relative z-10 py-12 lg:py-0">
        {/* LEFT COLUMN: Main Typography & CTAs */}
        <div className={`col-span-1 lg:col-span-6 flex flex-col justify-center text-left transition-all duration-1000 transform ${mounted ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>

          {/* Main Title */}
          <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-slate-900 leading-[1.12] mb-6 tracking-tight">
            {t.hero.titlePart1}
            <span className="text-blue-600 drop-shadow-[0_2px_10px_rgba(37,99,235,0.08)] bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              {t.hero.titlePart2}
            </span>
          </h1>

          {/* Description */}
          <p className="text-slate-950 lg:text-slate-600 text-sm sm:text-base lg:text-lg mb-8 leading-relaxed max-w-xl font-bold lg:font-medium">
            {t.hero.description}
          </p>

          {/* CTAs */}
          <div className="flex flex-row gap-2.5 sm:gap-4 items-center">
            <button
              onClick={() => handleScrollTo("services")}
              className="flex-1 lg:flex-initial px-3 py-2.5 sm:px-7 sm:py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-none lg:rounded-xl shadow-md hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-1.5 hover:-translate-y-0.5 select-none border border-transparent text-[11px] sm:text-base cursor-pointer"
            >
              {t.hero.exploreBtn}
              <span className="text-xs sm:text-sm">→</span>
            </button>
            <button
              onClick={() => handleScrollTo("contact")}
              className="flex-1 lg:flex-initial px-3 py-2.5 sm:px-7 sm:py-4 bg-white hover:bg-slate-50 text-slate-700 font-bold rounded-none lg:rounded-xl border border-slate-200 shadow-sm transition-all duration-300 flex items-center justify-center hover:-translate-y-0.5 select-none text-[11px] sm:text-base cursor-pointer"
            >
              {t.hero.talkBtn}
            </button>
          </div>
        </div>

        {/* RIGHT COLUMN: Building Image & Floating Card */}
        <div className={`col-span-1 lg:col-span-6 relative h-full min-h-[300px] lg:min-h-[600px] items-center transition-all duration-1000 delay-300 transform ${mounted ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'} hidden lg:flex`}>
          
          {/* Building image with smooth gradient blend mask (Desktop Only) */}
          <div className="absolute right-[-4vw] lg:right-[-8vw] top-[-5vh] bottom-[-5vh] w-[120%] h-[110%] hidden lg:block overflow-hidden">
            <div 
              className="w-full h-full hero-building-image"
              style={{
                backgroundImage: 'url("/images/glass_building.png")',
                backgroundSize: 'cover',
                backgroundPosition: 'center right',
                WebkitMaskImage: 'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.02) 10%, rgba(0,0,0,0.15) 22%, rgba(0,0,0,0.6) 42%, black 65%)',
                maskImage: 'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.02) 10%, rgba(0,0,0,0.15) 22%, rgba(0,0,0,0.6) 42%, black 65%)'
              }}
            />
          </div>

        </div>
      </div>
    </section>
  );
}

export default HeroSlider;