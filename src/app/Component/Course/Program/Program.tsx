"use client";
import React, { useEffect, useRef, useState } from "react";
import { FaCertificate, FaBookOpen, FaGraduationCap, FaAtom } from "react-icons/fa";

interface CardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  index: number;
}

const Card: React.FC<CardProps> = ({ title, description, icon, index }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      {
        threshold: 0.5,
      }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => {
      if (cardRef.current) {
        observer.unobserve(cardRef.current);
      }
    };
  }, []);

  return (
    <div
      ref={cardRef}
      className={`transition-all duration-1000 ease-in-out transform cursor-pointer ${
        isVisible ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-10 scale-95"
      }`}
      style={{
        transitionDelay: `${index * 200}ms`,
      }}
    >
      <div key={index} className="bg-black border-2 border-white border-opacity-35 hover:border-purple-400 hover:border-opacity-35 text-white p-8 rounded-xl h-full flex flex-col justify-start items-start text-left my-2 hover:scale-105 hover:shadow-xl  hover:bg-opacity-10 overflow-hidden">
        <div className="flex gap-5 items-center justify-start">
        <div className="text-purple-500 text-4xl mb-6 hover:text-white">{icon}</div>
        <h3 className="text-base font-semibold mb-4 ">{title}</h3>
        </div>
       
        <p className="text-gray-300 text-sm leading-relaxed  ">{description}</p>
      </div>
    </div>
  );
};

const cardDetails = [
  {
    title: "OEM Certification",
    description: "All programs are OEM certified programs. Recognized through out the globe.",
    icon: <FaCertificate />,
  },
  {
    title: "Hands-On Learning",
    description: "All programs ensure practical exposure through the Labs.",
    icon: <FaBookOpen />,
  },
  {
    title: "Immersive Learning Experience",
    description: "All programs are live training sessions conducted by industry professionals.",
    icon: <FaGraduationCap />,
  },
  {
    title: "Study Generative AI Tool",
    description: "You will get access to generative AI tools, designed to cater to all your queries.",
    icon: <FaAtom />,
  },
];

const CardSection: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isSectionVisible, setIsSectionVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry.isIntersecting) {
          setIsSectionVisible(true);
        }
      },
      {
        threshold: 0.2,
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <div className="flex items-center justify-center mt-2">
        <div className="bg-black m-0 p-0 min-h-screen w-[1000px] justify-center items-center" >
      <section
        ref={sectionRef}
        className={`transition-all duration-1000 ease-in-out ${
          isSectionVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
         <div className="md:flex ms:flex-col sm:flex sm:flex-row md:space-x-8 sm:space-x-0 p-10 px-0">
      
      <div className="p-6 bg-black border-2 hover:bg-black hover:bg-opacity-30 border-purple-400 border-opacity-35 rounded-lg shadow-md md:w-1/4 mb-5">
        <h2 className="text-lg font-semibold text-blue-400 text-center">Next Cohort starts</h2>
        <p className="text-base font-medium text-gray-300 mt-2 text-center">28 Sep, 2023</p>
      </div>

      <div className="p-6 bg-black border-2 hover:bg-black hover:bg-opacity-30 border-purple-400 border-opacity-35 rounded-lg shadow-md md:w-1/4 mb-5">
        <h2 className="text-lg font-semibold text-blue-400 text-center">Program Duration</h2>
        <p className="text-base font-medium text-gray-300 mt-2 text-center">03 Months</p>
      </div>

      <div className="p-6 bg-black hover:bg-black hover:bg-opacity-30 border-2 border-purple-400 border-opacity-35 rounded-lg shadow-md md:w-1/4 mb-5">
        <h2 className="text-lg font-semibold text-blue-400 text-center">Learning Format</h2>
        <p className="text-base font-medium text-gray-300 mt-2 text-center">Online Live Classes</p>
      </div>

      <div className="p-6 bg-black hover:bg-black hover:bg-opacity-30 border-2 border-purple-400 border-opacity-35 rounded-lg shadow-md md:w-1/4 mb-5">
        <h2 className="text-lg font-semibold text-blue-400 text-center">Batch Members</h2>
        <p className="text-base font-medium text-gray-300 mt-2 text-center">3</p>
      </div>
    </div>
        <h2 className="text-3xl text-white font-bold mb-8 text-center">Why Join This Program?</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 px-0" >
          {cardDetails.map((card, index) => (
            <Card
              key={index}
              title={card.title}
              description={card.description}
              icon={card.icon}
              index={index}
            />
          ))}
        </div>
      </section>
    </div>
    </div>
    
  );
};

export default CardSection;
