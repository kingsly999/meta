"use client"
import { axiosPublic } from "@/app/common/axiosPublic";
import { slugData } from "@/app/common/constants";
import BootcampTopics from "@/app/Component/Course/Bootcamp/Bootcamp";
import Course_details from "@/app/Component/Course/Course_details/Course_details";
import Eligibility from "@/app/Component/Course/Eligibility/Eligibility";
import FAQSection from "@/app/Component/Course/FAQ/Faq";
import FeatureAndRolesSection from "@/app/Component/Course/Feature&Role/FeatureandRole";
import SessionForm from "@/app/Component/Course/Form/SessionForm";
import Top_hiring_company from "@/app/Component/Course/Hiring_company/Top";
import CardSection from "@/app/Component/Course/Program/Program";
import Tools from "@/app/Component/Course/Tools/Tools";
import Footer from "@/app/Component/Footer/Footer";
import Header from "@/app/Component/Header/Header";
import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

const Courses = () => {
   const [Course, setCourse] = useState<any[]>([]);
      const [loading, setLoading] = useState(true);

      const pathname = usePathname(); // Get the current pathname
      const slug = pathname.split("/").pop();
      useEffect(() => {
        if (slug) {
            const getData = async () => {
                const courses = await fetchCourseDetails(slug);
                setCourse(courses);
                setLoading(false);
              };
              getData();
        }
       
      }, [slug]);
      const fetchCourseDetails = async (slug: string) => {
        try {
          const response = await axiosPublic.get("/lms/course-details", {
            params: { slug },
          });
          return response.data.courses;
        } catch (error) {
          console.error("Error fetching course details:", error);
          return [];
        }
      };
   
     
  return (
    <div>
      <Header  background="black"/>
      {/* <video
        className="fixed top-0 left-0 w-full h-full object-cover opacity-90 blur-3xl"
        src="/video/course_bg1.mp4"
        autoPlay
        loop
        muted
      ></video> */}
      <div className="container mx-auto flex flex-col lg:flex-row items-center z-10">
   
        <div className="w-full space-y-6 z-10">
          <Course_details course={Course}/>
        </div>
      </div>
      <div>
      <CardSection  />
      {Course.length>0?
Course[0].partnerId==3 ?
    <Tools course={Course}/>:null  
 :
null
      }

      <FeatureAndRolesSection course={Course} />
      <Eligibility course={Course}/>
      <BootcampTopics course={Course} />
      <FAQSection course={Course}/>
      <Top_hiring_company course={Course}/>
      <Footer/>
      </div>
     
    </div>
  );
};
 
export default Courses;
 
 