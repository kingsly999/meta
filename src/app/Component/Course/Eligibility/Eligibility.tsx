import React from "react";
import { FiCloud } from "react-icons/fi";
import { FcGoogle } from "react-icons/fc";
import { FaUserGraduate } from "react-icons/fa";

const timelineData = [
  {
    title: "IT Professionals",
    description: "Who want to learn more about cloud computing.",
    icon: <FiCloud className="text-black w-10 h-10 sm:w-12 sm:h-12 md:w-16 md:h-16 lg:w-20 lg:h-20 shadow-xl p-2 sm:p-3 rounded-full" />,
    color: "purple-600",
  },
  {
    title: "Beginners",
    description: "Who want to start a career in cloud computing.",
    icon: <FaUserGraduate className="text-black w-10 h-10 sm:w-12 sm:h-12 md:w-16 md:h-16 lg:w-20 lg:h-20 shadow-xl p-2 sm:p-3 rounded-full" />,
    color: "green-500",
  },
  {
    title: "Anyone Interested",
    description: "In learning about Google Cloud and its features.",
    icon: <FcGoogle className="w-10 h-10 sm:w-12 sm:h-12 md:w-16 md:h-16 lg:w-20 lg:h-20 shadow-xl p-2 sm:p-3 rounded-full" />,
    color: "blue-400",
  },
];

const Timeline: React.FC = () => {
  return (
    <div className="relative mx-auto px-4 sm:px-6 md:px-8 lg:px-12 max-w-7xl py-12">
      <div className="relative text-center mb-8">
        <h1 className="text-white text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold">
          Eligibility Criteria
        </h1>
      </div>
      <div className="relative flex flex-col space-y-8 md:space-y-0 md:grid md:grid-cols-3 md:gap-6 lg:gap-8">
        {timelineData.map((item, index) => (
          <div key={index} className="flex justify-center">
            <div
              className="flex items-center space-x-4 w-full max-w-xs md:max-w-sm lg:max-w-md bg-white shadow-lg rounded-full p-4 md:p-6"
              style={{ border: `8px solid ${getTailwindColor(item.color)}` }}
            >
              <div className="flex items-center justify-center bg-white rounded-full shadow-lg">
                {item.icon}
              </div>
              <div className="text-left">
                <h3 className="text-sm sm:text-base md:text-lg lg:text-xl font-semibold">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm md:text-base lg:text-lg text-gray-800">
                  {item.description}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const getTailwindColor = (color: string) => {
  const colors: { [key: string]: string } = {
    "purple-600": "#7e22ce",
    "green-500": "#10b981",
    "blue-400": "#60a5fa",
  };
  return colors[color] || "#000000";
};

export default Timeline;
