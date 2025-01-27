"use client";
import { useState } from "react";

import Sidebar from "../Sidebar/Sidebar";
import CourseCard from "../CourseCard/CourseCard";
import CourseNav from "../CourseNav/CourseNav";
import Certifications from '../Certifications/Certifications';
import { useCourseManagement } from "@/app/hooks/useCourseManagement";
import Header from "../Header/Header";
import Footer from "../Footer/Footer";

export default function Home() {
  const {
    courses,
    displayedCourses,
    handleLoadMore,
    handleFilter,
    handleSearch,
    hasMore
  } = useCourseManagement(18);
  
  const [activeTab, setActiveTab] = useState<'courses' | 'certifications'>('courses');

  return (
    <div className=" bg-black">
      <main >
        
    <Header background="black"/>

        <div className="container mx-auto px-4 py-8">
          <CourseNav 
            activeTab={activeTab} 
            onTabChange={setActiveTab}
          />
          
          {activeTab === 'courses' ? (
            <div className="flex flex-col lg:flex-row gap-4 h-full">
              <aside className="lg:w-3/12">
                <Sidebar 
                  onFilter={handleFilter} 
                  courses={courses} 
                  onSearch={handleSearch}
                />
              </aside>
              <main className="lg:w-9/12 h-full">
                <CourseCard 
                  courses={displayedCourses} 
                  onLoadMore={handleLoadMore}
                  hasMore={hasMore}
                />
              </main>
            </div>
          ) : (
            <div className="flex flex-col lg:flex-row gap-8 justify-center">
           
            <Certifications />

          </div>
          )}
        </div>
        <Footer/>
      </main>
    </div>
  );
}
