import { basepath } from "@/app/common/constants";
import React from "react";
import { Parallax } from "react-scroll-parallax";

const Journey: React.FC = () => {
  return (
    <div className="w-full min-h-screen bg-" >
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className=" relative h-[250px] sm:h-[450px] md:h-[550px] lg:h-[450px] overflow-hidden rounded-lg">
            <Parallax translateY={[-20, 20]} className="h-full ">
            <img
                  src={`${basepath}/images/journey.jpg`}
                  alt="Mission"
                  className="w-full h-full object-cover opacity-90"
                />
            </Parallax>
          </div>

          <div className="text-white space-y-6 p-4">
            <div className="space-y-2 animate-fade-in">
              <h2 className="text-2xl md:text-3xl font-bold">
                Welcome to Meta Cognitive
              </h2>
              <p className="text-3xl md:text-4xl text-blue-400 font-bold">
                Our Inspirational Journey
              </p>
              <p className="text-lg md:text-xl leading-relaxed text-justify">
                Our parent company, being one of the reputed training partners of all major OEMs, found a staggering difference between the content that is being trained for company employees and the syllabus that is being taught to the retail learners.
              </p>
              <p className="text-lg md:text-xl leading-relaxed text-justify">
                Our journey started with the wisdom and expertise passed down by our parent company, which has been tirelessly training industrial professionals for years. Inspired by their success, we envisioned a platform that could take the same dedication and knowledge to a global audience.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Journey;
