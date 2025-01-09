"use client";
import React, { JSX, useEffect, useState } from "react";
import { FaCloud, FaShieldAlt, FaBoxes, FaDesktop } from "react-icons/fa";

import Timeline from "@mui/lab/Timeline";
import TimelineItem from "@mui/lab/TimelineItem";
import TimelineSeparator from "@mui/lab/TimelineSeparator";
import TimelineConnector from "@mui/lab/TimelineConnector";
import TimelineContent from "@mui/lab/TimelineContent";
import TimelineOppositeContent from "@mui/lab/TimelineOppositeContent";
import TimelineDot from "@mui/lab/TimelineDot";

import Typography from "@mui/material/Typography";
const toolsData = [
  { icon: <FaCloud />, title: "Google Cloud Platform Billing" },
  { icon: <FaShieldAlt />, title: "Google Cloud IAM & Admin" },
  { icon: <FaBoxes />, title: "Google Kubernetes Engine (GKE)" },
  { icon: <FaDesktop />, title: "Google Cloud Console" },
];

const Tools: React.FC = () => {
  const [isVisible, setIsVisible] = useState<boolean[]>(
    Array(toolsData.length).fill(false)
  );
  const [isH2Visible, setIsH2Visible] = useState<boolean>(false);
  const [isPVisible, setIsPVisible] = useState<boolean>(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const target = entry.target;
          if (entry.isIntersecting) {
            if (target.classList.contains("tool-card")) {
              const index = Number(target.getAttribute("data-index"));
              setIsVisible((prev) => {
                const updated = [...prev];
                updated[index] = true;
                return updated;
              });
            } else if (target.id === "tools-section-h2") {
              setIsH2Visible(true);
            } else if (target.id === "tools-section-p") {
              setIsPVisible(true);
            }
          }
        });
      },
      { threshold: 0.5 }
    );

    const elements = document.querySelectorAll(
      ".tool-card, #tools-section-h2, #tools-section-p"
    );
    elements.forEach((el) => observer.observe(el));

    return () => {
      elements.forEach((el) => observer.unobserve(el));
    };
  }, []);
  function stepColor(index: number): string {
    const colors = [
      "bg-pink-500",
      "bg-green-500",
      "bg-purple-500",
      "bg-orange-500",
      "bg-blue-500",
    ];
    return colors[index % colors.length];
  }

  return (
    <section id="tools-section" className="bg-black text-white py-12 px-6 flex">
      <div className="w-[1000px] mx-auto ">
        <h2
          id="tools-section-h2"
          className={`text-3xl font-bold  text-center mb-6 transition-all duration-500 ease-in-out ${
            isH2Visible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-10"
          }`}
        >
          Tools We Cover
        </h2>
        <p
          id="tools-section-p"
          className={`text-justify text-gray-300 mb-12 transition-all duration-500 ease-in-out ${
            isPVisible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-10"
          }`}
        >
          The Google Associate Cloud Engineer (ACE) certification is a valuable
          credential that demonstrates your skills and knowledge in Google Cloud
          Platform (GCP). It is designed for individuals who have experience
          working with public clouds and on-premises solutions, and who are able
          to use the Google Cloud Console and the command-line interface to
          perform common platform-based tasks.
        </p>
        <div className="gap-6">
          <div className="relative w-full overflow-hidden">
            <div className="relative flex items-center">
              <div className="flex justify-between w-full">
                <Timeline position="alternate">
                  {toolsData.map((tool, index) => (
                    <TimelineItem key={index}>
                      <TimelineOppositeContent
                        sx={{ m: "auto 0" }}
                        align={index % 2 === 0 ? "right" : "left"} 
                        variant="body2"
                        color="text.secondary"
                      ></TimelineOppositeContent>
                      <TimelineSeparator>
                        {index > 0 && <TimelineConnector style={{height:"15px"}} />}
                        <TimelineDot
                          color={index % 2 === 0 ? "primary" : "secondary"}
                          style={{fontSize:"30px",padding:"10px"}}
                        >
                          {tool.icon}
                        </TimelineDot>
                        {index < toolsData.length - 1 && <TimelineConnector style={{height:"15px"}} />}
                      </TimelineSeparator>
                      <TimelineContent sx={{py:"30px"}} >
                        <Typography variant="h6" component="span">
                          {tool.title}
                        </Typography>
                        {/* <Typography>
                          {`This is ${tool.title} step`}{" "}
                        </Typography> */}
                      </TimelineContent>
                    </TimelineItem>
                  ))}
                </Timeline>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Tools;
