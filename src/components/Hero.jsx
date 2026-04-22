import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import brown from "../assets/Hero_Icons/brown.png";
import white from "../assets/Hero_Icons/white.png";
import black from "../assets/Hero_Icons/black.png";
export default function Hero() {
  const slides = [
    {
      id: 1,
      title: "Black",
      outline: "Elegant",
      side: "Premium",
      image: black,
    },
    {
      id: 2,
      title: "White",
      outline: "Modern",
      side: "Luxury",
      image: white,
    },
    {
      id: 3,
      title: "Brown",
      outline: "Classic",
      side: "Style",
      image: brown,
    },
  ];

  const [current, setCurrent] = useState(0);

  const prevSlide = () => {
    setCurrent((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="relative min-h-screen overflow-hidden bg-black text-white">
      {/* Right side light effect */}
      <div className="absolute top-0 right-0 h-full w-[45%] bg-gradient-to-l from-zinc-300/30 via-zinc-500/10 to-transparent blur-2xl" />

      <div className="relative z-10 flex min-h-screen flex-col lg:flex-row px-5 sm:px-8 lg:px-16 py-8">
        {/* Left Content */}
        <div className="relative flex w-full lg:w-[75%] items-center justify-center">
          {/* Outline text */}
          <h1 className="pointer-events-none font-Quintessential absolute top-4 left-1/2 -translate-x-1/2 lg:left-8 lg:translate-x-0 text-[60px] sm:text-[90px] lg:text-[150px] font-black uppercase tracking-[10px] text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.25)] leading-none z-0">
            {slides[current].outline}
          </h1>

          {/* Left Arrow exactly near shoe */}
          <button
            onClick={prevSlide}
            className="absolute left-0 sm:left-2 lg:left-4 top-1/2 -translate-y-1/2 z-30 flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-full bg-white/5 border border-white/20 backdrop-blur-md hover:bg-white/10 transition"
          >
            <ChevronLeft className="h-7 w-7" />
          </button>

          {/* Shoe and Stand */}
          <div className="relative flex w-full items-center justify-center mt-16 lg:mt-0">
            <div className="relative w-full max-w-[1000px] flex items-center justify-center">
              <img
                src={slides[current].image}
                alt={slides[current].title}
                className="relative z-20 w-[95%] sm:w-[85%] lg:w-[700px] object-contain transition-all duration-500"
              />

              {/* Shadow */}
              <div className="absolute bottom-10 h-10 w-[70%] rounded-full bg-black/80 blur-2xl z-10" />

              {/* Circular Stand */}
              <div className="absolute bottom-[-20px] sm:bottom-[-30px] z-0 h-[140px] w-[90%] sm:h-[180px] sm:w-[75%] rounded-[100%] bg-gradient-to-b from-zinc-400 to-zinc-900 opacity-80" />
            </div>
          </div>

          {/* Right Arrow near shoe */}
          <button
            onClick={nextSlide}
            className="absolute right-0 sm:right-2 lg:right-4 top-1/2 -translate-y-1/2 z-30 flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-full bg-white/5 border border-white/20 backdrop-blur-md hover:bg-white/10 transition"
          >
            <ChevronRight className="h-7 w-7" />
          </button>
        </div>

        {/* Right Side */}
        <div className="relative mt-10 lg:mt-0 flex w-full lg:w-[25%] flex-col justify-between items-end">
          {/* Vertical Text */}
          <div className="hidden lg:block  font-Quintessential absolute right-0 top-1/2 -translate-y-1/2 rotate-180 [writing-mode:vertical-rl] text-[90px] font-black uppercase tracking-[10px] text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.2)]">
            {slides[current].side}
          </div>

          {/* Bottom Area */}
          <div className="mt-auto flex w-full flex-col items-start lg:items-end gap-6">
            <div className="flex items-center gap-4 self-start lg:self-auto">
              <h2 className="text-4xl sm:text-5xl font-Bitcount lg:text-6xl font-black uppercase tracking-[6px]">
                {slides[current].title}
              </h2>
              <div className="h-5 w-5 rounded-full border-2 border-white" />
            </div>

            {/* Small Slider Indicators */}
            <div className="flex gap-3 self-start lg:self-auto">
              {slides.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrent(index)}
                  className={`h-3 rounded-full transition-all duration-300 ${
                    current === index
                      ? "w-10 bg-white"
                      : "w-3 border border-white/60"
                  }`}
                />
              ))}
            </div>

            <button className="border border-white/20 bg-white/5 px-8 sm:px-12 py-4 text-2xl sm:text-3xl font-bold uppercase tracking-[4px] backdrop-blur-md hover:bg-white hover:text-black transition duration-300">
              Buy Now
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
