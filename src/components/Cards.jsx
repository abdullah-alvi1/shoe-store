import React, { useState, useRef, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function Cards() {
  const products = [
    {
      title: "Loafers",
      image:
        "https://scontent.fisb12-1.fna.fbcdn.net/v/t39.30808-6/488046607_1224839786319048_6380028678032434302_n.jpg?_nc_cat=107&ccb=1-7&_nc_sid=13d280&_nc_ohc=zCqq43_CB0oQ7kNvwFih2UI&_nc_oc=AdorSGKGdCxLbiUBCNvgbdgXWiBDdo6HxMVRybwpRfAYfXCVocVQcd5_D00Wr0U1HJs&_nc_zt=23&_nc_ht=scontent.fisb12-1.fna&_nc_gid=YCn1J5Py-h2HnclqvNEMtg&_nc_ss=7a3a8&oh=00_Af3hMC1QBBZ7tHZkTtSuVx29ZJDp35Rty1PoBzrgBmw7Fg&oe=69DDB346",
    },
    {
      title: "Slippers",
      image:
        "https://scontent.fisb12-1.fna.fbcdn.net/v/t39.30808-6/487081777_1217744273695266_8596439983313046322_n.jpg?_nc_cat=102&ccb=1-7&_nc_sid=13d280&_nc_ohc=D2juldO7FXcQ7kNvwGkp34O&_nc_oc=AdoLWE3LYLjr2Y3Fo7athzUhSRaElQupkXXdfc67nlhGG2Ss4xeCC4_HOXbLPJglwOM&_nc_zt=23&_nc_ht=scontent.fisb12-1.fna&_nc_gid=RtVarAiOE190B1Xv1HilHA&_nc_ss=7a3a8&oh=00_Af1vXkEmZRlmADPBwpx72J6IxCFp3NjTu-6kAjx8AVLCLw&oe=69DDA8D8",
    },
    {
      title: "Sneakers",
      image:
        "https://scontent.fisb12-1.fna.fbcdn.net/v/t39.30808-6/488258358_1224656753004018_1826188621689750144_n.jpg?_nc_cat=108&ccb=1-7&_nc_sid=13d280&_nc_ohc=9SWAhFAj9boQ7kNvwGgT9AR&_nc_oc=AdoaVkORwMaeL5lfgF4ipsWtjTAdSzc1YPTKqGMUksCUzRWLbTqYnILHCF_HpMNRzQo&_nc_zt=23&_nc_ht=scontent.fisb12-1.fna&_nc_gid=nQN6hYzFsjs6rf6dZbNrNg&_nc_ss=7a3a8&oh=00_Af0Q-j23xPoVl8CwdPLZmzA5km1jlgIafSsEES9KA7QKfQ&oe=69DDAF75",
    },
    {
      title: "Joggers",
      image:
        "https://scontent.fisb12-1.fna.fbcdn.net/v/t39.30808-6/486781347_1217057630430597_7872620031548942707_n.jpg?_nc_cat=110&ccb=1-7&_nc_sid=13d280&_nc_ohc=YXmf4vM66OIQ7kNvwG-tTZA&_nc_oc=AdrhcXm0vGiBR-DzzIY4S721TmqCLoLlcmhJ05ifNwIitWGcgtY3WzRy75-0yE-glw0&_nc_zt=23&_nc_ht=scontent.fisb12-1.fna&_nc_gid=P9tV6uTt5YfNp8gGv5vmeQ&_nc_ss=7a3a8&oh=00_Af04H3UIa0-MwmqsxSAAOHJGAw-4e_XOCjQthuiZ_u7gEQ&oe=69DD9B02",
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const containerRef = useRef(null);
  const cardsPerView = 2;

  const scrollNext = () => {
    if (currentIndex < products.length - cardsPerView) {
      setCurrentIndex(currentIndex + cardsPerView);
    }
  };

  const scrollPrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - cardsPerView);
    }
  };

  useEffect(() => {
    if (containerRef.current) {
      const cardWidth = containerRef.current.offsetWidth / cardsPerView;
      containerRef.current.scrollTo({
        left: currentIndex * cardWidth,
        behavior: "smooth",
      });
    }
  }, [currentIndex]);

  return (
    <section className="w-full py-14 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-10">
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 font-jost">
            Trending Footwear
          </h2>
          <p className="text-gray-500 mt-3 text-sm md:text-base font-nunito">
            Discover our premium collection of loafers, slippers, sneakers and joggers.
          </p>
        </div>

        {/* Desktop grid */}
        <div className="hidden sm:grid grid-cols-2 lg:grid-cols-4 gap-5 md:gap-7 cursor-pointer">
          {products.map((item, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-3xl h-[260px] sm:h-[320px] md:h-[380px] cursor-pointer"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/50 transition-all duration-500" />
              <div className="absolute inset-0 flex items-center justify-center transition-all duration-500 group-hover:-translate-y-6">
                <h3 className="text-white text-2xl sm:text-3xl md:text-4xl font-extrabold uppercase tracking-[0.2em] opacity-35 group-hover:opacity-100 transition-all duration-500">
                  {item.title}
                </h3>
              </div>
              <div className="absolute inset-x-0 bottom-0 flex flex-col items-center pb-6 translate-y-20 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                <button className="px-5 py-2.5 cursor-pointer rounded-full border border-white text-white font-medium hover:bg-white hover:text-black transition-all duration-300">
                  More Option
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile slider */}
        <div className="sm:hidden relative">
          <div
            ref={containerRef}
            className="flex overflow-hidden gap-4"
          >
            {products.map((item, index) => (
              <div
                key={index}
                className="flex-shrink-0 w-1/2 relative overflow-hidden rounded-3xl h-[260px] cursor-pointer group"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/50 transition-all duration-500" />
                <div className="absolute inset-0 flex items-center justify-center transition-all duration-500 group-hover:-translate-y-6">
                  <h3 className="text-white text-xl font-bold uppercase opacity-35 group-hover:opacity-100 transition-all duration-500">
                    {item.title}
                  </h3>
                </div>
                <div className="absolute inset-x-0 bottom-0 flex flex-col items-center pb-4 translate-y-20 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                  <button className="px-4 py-2 cursor-pointer rounded-full border border-white text-white font-medium hover:bg-white hover:text-black transition-all duration-300 text-sm">
                    More Option
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Arrows */}
          <button
            onClick={scrollPrev}
            className="absolute left-0 top-1/2 -translate-y-1/2 bg-black/30 text-white p-2 rounded-full"
          >
            <ChevronLeft size={24} />
          </button>
          <button
            onClick={scrollNext}
            className="absolute right-0 top-1/2 -translate-y-1/2 bg-black/30 text-white p-2 rounded-full"
          >
            <ChevronRight size={24} />
          </button>
        </div>
      </div>
    </section>
  );
}