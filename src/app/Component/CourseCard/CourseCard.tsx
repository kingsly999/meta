import React, { memo } from "react";
import { CourseData } from "@/app/utils/api";
import { useRouter } from "next/navigation";

interface CourseCardProps {
  courses: CourseData[];
  onLoadMore: () => void;
  hasMore: boolean;
}

const CourseCard: React.FC<CourseCardProps> = memo(
  ({ courses, onLoadMore, hasMore }) => {
    const router = useRouter();

    return (
      <div className="h-[60vh] md:h-[120vh] lg:h-[100vh]">
        <div className=" h-full overflow-y-scroll custom-scrollbar p-2">
          <div className="grid grid-cols-1 sm:grid-cols-1 lg:grid-cols-3 gap-3">
            {courses.map((course) => (
              <div
                key={course.courseId}
                className="div h-[10em] w-full  bg-black border border-gray-500 m-auto rounded-[1em] overflow-hidden relative group  z-0 cursor-pointer transition-all duration-300 hover:transform hover:scale-105"
                onClick={() => router.push(`/Courses/${course.slug}`)}
              >
                <div className="circle absolute h-[6em] w-[6em] -top-[5.5em] -right-[4em] rounded-full bg-purple-500 group-hover:scale-[800%] duration-500 z-[-1] op"></div>
                <div className="p-6">
                  <div className="flex justify-between flex-col md:flex-row">
                    {/* Partner Badge */}
                    {course.Partner && (
                      <div className="mb-3 flex whitespace-nowrap">
                        <span className="border-[0.3px] border-purple-400 group-hover:text-black group-hover:bg-white text-white text-xs md:text-sm px-2 py-1 rounded-full">
                          {course.Partner.partnerName}
                        </span>
                      </div>
                    )}

                    {/* Category Tag */}
                    <div className="flex items-center mb-0 md:mb-3 whitespace-nowrap">
                      {course.CourseCategory && (
                        <span className="bg-lavender-900/50 text-purple-400  group-hover:text-black   text-xs px-0.5 py-1 rounded-full border-lavender-700 group-hover:font-Semi bold">
                          {course.CourseCategory.categoryName}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Course Title */}
                  <h3 className="text-sm md:text-lg font-medium text-gray-200 mb-3 group-hover:text-black line-clamp-2 ">
                    {course.title}
                  </h3>
                </div>
              </div>
            ))}
          </div>
          {hasMore && (
            <div className="flex justify-center mt-10">
              <button
                onClick={onLoadMore}
                className="text-black bg-white px-8 py-3 rounded-lg hover:bg-lavender-700 transition-colors duration-300 shadow-md hover:shadow-lg"
              >
                Load More Courses
              </button>
            </div>
          )}
        </div>

        {/* Load More Button */}
      </div>
    );
  }
);

CourseCard.displayName = "CourseCard";
export default CourseCard;
