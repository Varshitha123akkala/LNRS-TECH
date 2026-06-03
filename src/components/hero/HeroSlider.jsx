import { useEffect, useState } from "react"; // eslint-disable-line no-unused-vars

import { Swiper, SwiperSlide } from "swiper/react";

import {
  Autoplay,
  EffectCreative,
} from "swiper/modules";

import { motion, AnimatePresence } from "framer-motion"; // eslint-disable-line no-unused-vars

import { useLanguage } from "../../context/LanguageContext";

import { translations } from "../../translations/translations";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/effect-creative";

import "./HeroSlider.css";

const slides = [

  {
    image:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f",
  },

  {
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3",
  },

  {
    image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978",
  },

];

function HeroSlider() {

  const { language } = useLanguage();

  const t = translations[language];

  return (
    <>

      {/* HERO */}
      <section
        id="home"
        className="
        h-screen
        relative
        overflow-hidden
        "
      >

        {/* BACKGROUND VIDEO */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className="
          absolute
          inset-0
          w-full
          h-full
          object-cover
          z-0
          pointer-events-none
          "
        >
          <source src="/videos/ai video.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>

        {/* OVERLAYS FOR MAXIMUM CONTRAST */}
        <div className="absolute inset-0 bg-black/65 z-[1]" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/35 to-transparent z-[2]" />



        {/* SWIPER */}
        <Swiper
          modules={[
            Autoplay,
            EffectCreative,
          ]}

          effect="creative"

          creativeEffect={{

            prev: {
              shadow: true,
              translate: ["-20%", 0, -1],
              opacity: 0.5,
            },

            next: {
              translate: ["100%", 0, 0],
              scale: 0.92,
            },

          }}

          speed={2200}

          autoplay={{
            delay: 5000,
            disableOnInteraction: false,
          }}

          loop={true}

          className="h-full"
        >

          {slides.map((slide, index) => (

            <SwiperSlide key={index}>

              <div
                className="
                h-screen
                relative
                w-full
                "
              >

                {/* CONTENT */}
                <div
                  className="
                  relative
                  z-20

                  h-full

                  flex
                  items-center
                  justify-center

                  text-center

                  px-5
                  md:px-6
                  "
                >

                  <div className="hero-content-wrapper max-w-4xl mx-auto flex flex-col items-center justify-center">

                    {/* SUBTITLE */}
                    <p
                      className="
                      text-cyan-400
                      drop-shadow-[0_0_8px_rgba(6,182,212,0.4)]

                      uppercase

                      tracking-[0.25em]
                      md:tracking-[0.5em]

                      text-[10px]
                      md:text-sm

                      mb-6
                      md:mb-8

                      font-semibold
                      "
                    >

                      {t.hero.slides[index].subtitle}

                    </p>

                    {/* TITLE */}
                    <h1
                      className="
                      max-w-5xl

                      mx-auto

                      text-3xl
                      sm:text-4xl
                      md:text-6xl
                      lg:text-7xl

                      font-semibold

                      leading-tight
                      tracking-tight

                      text-white
                      drop-shadow-[0_4px_24px_rgba(0,0,0,0.95)]
                      "
                    >

                      {t.hero.slides[index].title}

                    </h1>

                  </div>

                </div>

              </div>

            </SwiperSlide>

          ))}

        </Swiper>

      </section>

    </>

  );
}

export default HeroSlider;