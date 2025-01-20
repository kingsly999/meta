"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import axios from "axios";
import SessionForm from "../Form/SessionForm";

const Course_details: React.FC = () => {
    const [userCourse, setUserInfo] = useState<any[]>([]);
    const [loading, setLoading] = useState(true); // Add loading state
  
    const axiosPublic = axios.create({
      baseURL: "http://stu.globalknowledgetech.com:5001",
    });
  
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
  
    useEffect(() => {
      const getData = async () => {
        const courses = await fetchCourseDetails("prompt-engineering-for-gen-ai");
        setUserInfo(courses);
        setLoading(false); // Update loading state after data is fetched
      };
      getData();
    }, []);
  
    if (loading) {
      return <div>Loading...</div>; // Show a loading indicator or placeholder
    }
  
    return (
      <div className="flex  items-center justify-center relative -top-8">
        <img src="/course_icon/bg1.jpg" alt="bg" className="absolute w-full h-screen object-fill opacity-90" />
        <div className="bg-black bg-opacity-70 items-center justify-center rounded-lg w-[1000px] border-white border-[1px] border-opacity-15 z-10 md:grid grid-cols-2 sm:grid md:grid-cols-2 sm:grid-cols-1 mt-4">
          <div>
            <div className="text-left bg-transparent p-2">
              {userCourse.length > 0 &&
                userCourse.map((user, index) => (
                  <div key={user.id || index}>
                    <h1 className="text-4xl font-semibold text-blue-400 mt-10 mb-6 px-6 hover:text-white">
                      {user.title}
                    </h1>
                    <p className="text-lg mt-4 w-full text-gray-200 content-left mb-4 px-6 text-justify">
                      {user.description}
                    </p>
                  </div>
                ))}
            </div>
            <div className="flex items-center space-x-3 px-6">
              <div className="bg-gray-400 flex space-x-3 px-6 items-center rounded-xl bg-opacity-30">
                <Image src="/Hiring-company/cloud.jpg" alt="cloud certificate logo" width={45} height={45} className="rounded-full" />
                <span className="text-xl font-semibold text-white">Certified by</span>
                <Image src="/Hiring-company/google.svg" alt="Google logo" width={80} height={80} />
              </div>
            </div>
            <div className="mt-4 space-x-4 px-6 mb-5">
              <button className="group group-hover:before:duration-500 group-hover:after:duration-500 after:duration-500 hover:border-purple-400  duration-500 before:duration-500 hover:duration-500 hover:after:-right-8 hover:before:right-12 hover:before:-bottom-8 hover:before:blur  hover:underline-offset-4  origin-left hover:decoration-2 hover:text-purple-500 relative bg-neutral-800 h-12 w-44 border text-center p-3 text-gray-50 text-base font-bold rounded-lg  overflow-hidden  before:absolute before:w-12 before:h-12 before:content[''] before:right-1 before:top-1 before:z-10  before:rounded-full before:blur-lg  after:absolute after:z-10 after:w-20 after:h-20 after:content['']  after:bg-purple-500 after:bg-opacity-50 after:right-8 after:top-3 after:rounded-full after:blur-lg">
                Enroll Now
              </button>
            </div>
          </div>
          <div className="z-20 justify-items-center">
            <SessionForm />
          </div>
        </div>
      </div>
    );
  };
  

export default Course_details;
