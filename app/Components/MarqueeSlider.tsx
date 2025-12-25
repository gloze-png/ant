"use client"
import React from "react";
import { Splide, SplideSlide, SplideProps } from "@splidejs/react-splide";
import "@splidejs/react-splide/css";

const items: string[] = [
  "- Innovation in Digital Solutions",
  "- Shaping the Future of Technology",
  "- Empowering Businesses",
  "- Creativity, Technology & Innovation",
  "- Building Next-Gen Experiences",
];

const MarqueeSlider: React.FC = () => {
  const splideOptions: SplideProps["options"] = {
    type: "loop",
    drag: "free",
    autoWidth: true,
    arrows: false,
    pagination: false,
    gap: "3rem",
    speed: 2000000, // speed of the loop
    autoplay: true,
    interval: 0, // continuous motion
    pauseOnHover: false,
  };

  return (
    <div className="py-[2%] flex justify-center items-center">
      <div className="w-full overflow-hidden border-t border-white border-b flex justify-center items-center h-full">
        <Splide options={splideOptions}>
          {items.map((text: string, index: number) => (
            <SplideSlide key={index}>
              <div
                className="text-[6vw] md:text-[4vw] font-bold uppercase whitespace-nowrap"
                style={{
                  color: "transparent",
                  WebkitTextStroke: "2px #fff",
                }}
              >
                {text}
              </div>
            </SplideSlide>
          ))}
        </Splide>
      </div>
    </div>
  );
};

export default MarqueeSlider;
