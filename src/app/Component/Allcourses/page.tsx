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
  } = useCourseManagement(9);
  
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
            <div className="flex flex-col lg:flex-row gap-8">
              <aside className="lg:w-1/4">
                <Sidebar 
                  onFilter={handleFilter} 
                  courses={courses} 
                  onSearch={handleSearch}
                />
              </aside>
              <main className="lg:w-3/4">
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
