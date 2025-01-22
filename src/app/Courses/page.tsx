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
import React from "react";

const Courses = () => {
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
          <Course_details />
        </div>
      </div>
      <div>
      <CardSection />
      <Tools/>
      <FeatureAndRolesSection />
      <Eligibility/>
      <BootcampTopics />
      <FAQSection />
      <Top_hiring_company />
      <Footer/>
      </div>
      
    </div>
  );
};

export default Courses;
