"use client";
import { useState } from "react";

import { useCourseManagement } from "@/app/hooks/useCourseManagement";
import Header from "../Component/Header/Header";
import Footer from "../Component/Footer/Footer";
import OffersNav from "../Component/OffersNav/OffersNav";
import OffersCard from "../Component/OffersCard/OffersCard";

export default function Offers() {
  const {
    courses,
    displayedCourses,
    handleLoadMore,
    hasMore
  } = useCourseManagement(9);
  
  const [activeTab, setActiveTab] = useState<'Courses' | 'webinars'>('Courses');
console.log(displayedCourses);

  return (
    <div className=" bg-black">
      <main >
        
    <Header background="black"/>

        <div className="container mx-auto px-4 py-8">
          <OffersNav 
            activeTab={activeTab} 
            onTabChange={setActiveTab}
          />
          
          {activeTab === 'Courses' ? (
            <div className="flex flex-col lg:flex-row gap-8">
              <main>
                <OffersCard 
                  courses={displayedCourses} 
                />
              </main>
            </div>
          ) : (
            <div className="flex flex-col lg:flex-row gap-8 justify-center">
           
            

          </div>
          )}
        </div>
        <Footer/>
      </main>
    </div>
  );
}
