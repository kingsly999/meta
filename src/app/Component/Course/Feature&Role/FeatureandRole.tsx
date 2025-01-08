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

// Job Roles Data
interface Job {
  title: string;
  salary: string;
}

const jobs: Job[] = [
  { title: "Cloud DevOps Engineer", salary: "3.6-18LPA" },
  { title: "Cloud Support Associate", salary: "3-14LPA" },
  { title: "Junior Cloud Engineer", salary: "1.8-8LPA" },
  { title: "Cloud Infrastructure Engineer", salary: "2-10LPA" },
  { title: "Cloud Operations Analyst", salary: "4-11.5LPA" },
  { title: "Cloud Systems Administrator", salary: "3.4-16LPA" },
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
    <div className="flex items-center justify-center w-[1000px] bg-black bg-opacity-30 rounded-2xl border-2 border-purple-400 border-opacity-35 z-30">
      <div className="p-6 space-y-8 w-[1000px]">
        <h1
          className={`text-4xl text-center font-semibold text-blue-400 hover:text-white transform transition-all duration-700 ease-in-out`}
        >
          Key Features & Impact
        </h1>
        <div className="text-justify">
          <p
            className={`text-base text-justify text-white transform transition-all duration-700 ease-in-out`}
          >
            Learn from industry experts and experienced educators who are
            passionate about sharing their knowledge. Our instructors ensure you
            receive high-quality education. Access your courses 24/7, from
            anywhere.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {keyFeatures.map((feature, index) => (
            <div
              key={index}
              ref={(el) => {
                featureRefs.current[index] = el;
              }}
              className={`flex items-center space-x-6 transform transition-all duration-700 ease-in-out`}
              style={{
                transitionDelay: `${index * 100}ms`,
              }}
            >
              <div className="text-blue-500 text-5xl">{feature.icon}</div>
              <p className="text-gray-300 font-semibold">{feature.text}</p>
            </div>
          ))}
        </div>
      </div>
      {/* <div className="grid grid-cols-2 gap-x-10 gap-y-4 mt-10">
        {jobs.map((job, index) => (
          <div
            key={index}
            className={`w-56 h-20 rounded-xl p-4 pl-12 text-left transform transition-all duration-700 ease-in-out shadow-lg bg-white ${
              animate
                ? "translate-x-0 opacity-100"
                : "translate-x-full opacity-0"
            }`}
            style={{ transitionDelay: `${index * 200}ms` }}
          >
            <div className="absolute -left-6 top-1/2 transform -translate-y-1/2 flex items-center justify-center bg-black rounded-full w-12 h-12 shadow-md">
              <CiCloudOn size={24} color="white" />
            </div>
            <h2 className="font-bold text-sm text-blue-600">{job.title}</h2>
            <p className="text-sm font-medium text-gray-700">
              Avg Salary - {job.salary}
            </p>
          </div>
        ))}
      </div> */}
    </div>
  );
};

const FeatureAndRolesSection: React.FC = () => {
  return (
    <div className="flex min-h-screen w-full justify-center items-center">
    <div className="w-[1000px] bg-opacity-35 z-20 rounded-2xl">
      <KeyFeatures />
    </div>
  </div>
  
  );
};

export default FeatureAndRolesSection;
    