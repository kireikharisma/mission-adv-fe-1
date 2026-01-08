import React from "react";
import LabelHeroSection from "../atoms/LabelHeroSection";
import HeroActionGroup from "../molecules/HeroActionGroup";
import HeadlineContent from "../../assets/images/headline-content.png";

export default function HeroSection({ image = HeadlineContent }) {
  return (
    <section className="relative w-full h-[85vh] overflow-hidden">
      <img
        src={image}
        alt="headline"
        className="absolute inset-0 w-full h-full object-cover"
      />

      <div className="absolute inset-0 flex items-center ">
        <div className="px-6 sm:px-10 md:px-16 lg:px-24 w-full">
          <div className="flex flex-col items-start gap-6 max-w-2xl">
            <LabelHeroSection
              title="Duty After School"
              description="Sebuah benda tak dikenal mengambil alih dunia. Pelajar pun direkrut menjadi tentara garis depan."
            />
            <HeroActionGroup />
          </div>
        </div>
      </div>
    </section>
  );
}
