"use client";

import React, { useState, useEffect, useRef } from "react";
import { CiCloudOn } from "react-icons/ci";
import {
  FaUsers,
  FaLaptop,
  FaFileAlt,
  FaChalkboardTeacher,
  FaClock,
  FaUserTie,
} from "react-icons/fa";
import { JSX } from "react";

// Key Features Data
interface Feature {
  icon: JSX.Element;
  text: string;
}

const keyFeatures: Feature[] = [
  { icon: <FaUsers />, text: "Limited Batch Size" },
  { icon: <FaLaptop />, text: "Lab Access" },
  { icon: <FaFileAlt />, text: "Exam Vouchers" },
  { icon: <FaChalkboardTeacher />, text: "Live Training" },
  { icon: <FaClock />, text: "Quick Program" },
  { icon: <FaUserTie />, text: "Job Assistance" },
];

// KeyFeatures Component
const KeyFeatures: React.FC = () => {
  const [visible, setVisible] = useState<boolean[]>(
    new Array(keyFeatures.length).fill(false)
  );
  const featureRefs = useRef<(HTMLDivElement | null)[]>([]);

  const onIntersect = (entries: IntersectionObserverEntry[]) => {
    entries.forEach((entry) => {
      const index = featureRefs.current.indexOf(entry.target as HTMLDivElement);
      if (entry.isIntersecting) {
        setVisible((prev) => {
          const updated = [...prev];
          updated[index] = true;
          return updated;
        });
      }
    });
  };

  useEffect(() => {
    const observer = new IntersectionObserver(onIntersect, { threshold: 0.5 });
    featureRefs.current.forEach((ref) => {
      if (ref) {
        observer.observe(ref);
      }
    });

    return () => {
      observer.disconnect();
    };
  }, []);

  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimate(true);
    }, 3000); // 3 seconds delay
    return () => clearTimeout(timer); // Clean up timer
  }, []);

  return (
    <div className="w-full max-w-5xl px-4 sm:px-6 lg:px-8 py-8 bg-black bg-opacity-30 rounded-2xl border-2 border-purple-400 border-opacity-35">
      <div className="space-y-8">
        <h1
          className="text-2xl sm:text-3xl md:text-4xl text-center font-semibold text-blue-400 hover:text-white transform transition-all duration-700 ease-in-out"
        >
          Key Features & Impact
        </h1>
        <p className="text-base sm:text-lg text-justify text-white">
          Learn from industry experts and experienced educators who are
          passionate about sharing their knowledge. Our instructors ensure you
          receive high-quality education. Access your courses 24/7, from
          anywhere.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {keyFeatures.map((feature, index) => (
            <div
              key={index}
              ref={(el) => {
                featureRefs.current[index] = el;
              }}
              className={`flex items-center space-x-4 p-4 rounded-lg bg-gray-800 bg-opacity-50 transform transition-all duration-700 ease-in-out ${
                visible[index] ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="text-blue-500 text-4xl md:text-5xl">{feature.icon}</div>
              <p className="text-gray-300 font-semibold text-sm sm:text-base">
                {feature.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const FeatureAndRolesSection: React.FC = () => {
  return (
    <div className="flex justify-center items-center md:h-[500px] sm:h-[500px] px-4 sm:px-6 lg:px-8">
      <KeyFeatures />
    </div>
  );
};

export default FeatureAndRolesSection;
