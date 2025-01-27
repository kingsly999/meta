import React, { memo, useState } from "react";
import { CourseData } from "@/app/utils/api";
import { useRouter } from "next/navigation";

interface CourseCardProps {
  courses: CourseData[];
}

const OffersCard: React.FC<CourseCardProps> = memo(({ courses }) => {
  const router = useRouter();
  const [isHovered, setIsHovered] = useState<number | null>(null);

  const aiCourses = courses
    .filter((course) => course.Partner?.partnerName === "Artificial Intelligence")
    .slice(0, 4);

  return (
    <div className="overflow-x-hidden">
        <h1 className="text-2xl text-purple-700 m-2">
            Artificial Intelligence
        </h1>
      <div className="flex flex-wrap gap-6 h-auto pt-2 m-2">
        {aiCourses.map((course, index) => (
          <div
            key={course.courseId}
            className="relative border-[0.3px] w-56 h-36 rounded-lg bg-[rgba(105,13,197,0.23)] flex flex-col overflow-hidden cursor-pointer transition-transform duration-500 hover:scale-105"
            onMouseEnter={() => setIsHovered(index)}
            onMouseLeave={() => setIsHovered(null)}
            onClick={() => router.push(`/Courses/${course.slug}`)}
          >
            <div
              className={`circle-animation ${
                isHovered === index ? "" : "reversed"
              }`}
            ></div>

            <div className="p-4 flex flex-col text-white text-base ">
              <div className="flex justify-between items-center mb-2 h-10">
                {course.Partner && (
                  <span className="text-[0.6rem] font-normal text-[rgba(240,248,255,0.691)]">
                    {course.Partner.partnerName}
                  </span>
                )}
                {course.CourseCategory && (
                  <span className="text-[0.6rem] font-normal text-[rgba(240,248,255,0.691)]">
                    {course.CourseCategory.categoryName}
                  </span>
                )}
              </div>
              <h3 className="text-sm leading-tight">{course.title}</h3>
            </div>
          </div>
        ))}

        <div className="flex justify-center col-span-4">
          <button
            onClick={() => {
              sessionStorage.setItem("Partner", "Artificial Intelligence");
              router.push(`/Courses?filter=${aiCourses[0].Partner?.partnerId}`);
            }}
            className="text-white hover:text-blue-400 px-6 py-3 rounded-lg hover:bg-lavender-700 transition-colors duration-300 shadow-md hover:shadow-lg w-full"
          >
            View More AI Courses
          </button>
        </div>
      </div>
    </div>
  );
});

OffersCard.displayName = "OffersCard";
export default OffersCard;
