import React from "react";
import { FiCloud } from "react-icons/fi";
import { FcGoogle } from "react-icons/fc";
import { FaUserGraduate } from "react-icons/fa";

const timelineData = [
  {
    title: "IT Professionals",
    description: "Who want to learn more about cloud computing.",
    icon: <FiCloud className="text-black w-20 h-20 shadow-xl p-3 rounded-full" />,
    color: "purple-600", // Color name without # for Tailwind compatibility
  },
  {
    title: "Beginners",
    description: "Who want to start a career in cloud computing.",
    icon: <FaUserGraduate className="text-black w-20 h-20 shadow-xl p-3 rounded-full" />,
    color: "green-500",
  },
  {
    title: "Anyone Interested",
    description: "In learning about Google Cloud and its features.",
    icon: <FcGoogle className="w-20 h-20 shadow-xl p-3 rounded-full" />,
    color: "blue-400",
  },
];

const Timeline: React.FC = () => {
  return (
    <div className="relative w-[1000px] mx-auto h-[300px]">
        <div className="relative text-center">
            <h1 className="text-white text-3xl font-semibold ">
                Eligibility Criteria
            </h1>
        </div>
      <div className="relative flex items-center justify-between space-x-4 py-24 px-6">
        {timelineData.map((item, index) => (
          <div key={index} className="relative flex-1">
            <div className="relative flex items-center justify-center w-full h-20 mx-auto">
              <div
                className={`relative flex items-center space-x-2 justify-start px-4 py-4 h-36 w-full rounded-full bg-white bg-opacity-100 shadow-md`}
                style={{
                  border: `10px solid ${getTailwindColor(item.color)}`, 
                }}
              >
                <div className="flex items-center justify-center  bg-white rounded-full shadow-xl">
                  {item.icon}
                </div>
                <div className=" text-start">
                  <h3 className="text-lg font-semibold">{item.title}</h3>
                  <p className="text-black text-sm">{item.description}</p>
                </div>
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
