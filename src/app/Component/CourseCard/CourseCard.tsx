import React, { memo } from 'react';
import { CourseData } from '@/app/utils/api';
import { useRouter } from 'next/navigation';

interface CourseCardProps {
  courses: CourseData[];
  onLoadMore: () => void;
  hasMore: boolean;
}

const CourseCard: React.FC<CourseCardProps> = memo(({ courses, onLoadMore, hasMore }) => {
  const router = useRouter();

  return (
    <div>
      <div className="h-[500px] overflow-y-auto overflow-x-hidden custom-scrollbar">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course) => (
            <div
              key={course.courseId}
              className="bg-black shadow-gray-300 rounded-2xl shadow-md overflow-hidden transition-all duration-300 hover:transform hover:scale-105 hover:border-[0.3px] cursor-pointer hover:shadow-lg"
              onClick={() => router.push(`/Courses/${course.slug}`)}
            >
              <div className="p-6">
                <div className="flex justify-between">
                  {/* Partner Badge */}
                  {course.Partner && (
                    <div className="mb-3">
                      <span className="border-[0.3px] border-purple-400 text-gray-300 text-sm px-3 py-1 rounded-full">
                        {course.Partner.partnerName}
                      </span>
                    </div>
                  )}

                  {/* Category Tag */}
                  <div className="flex items-center mb-3">
                    {course.CourseCategory && (
                      <span className="bg-lavender-900/50 text-purple-400 text-xs px-0.5 py-1 rounded-full border-lavender-700">
                        {course.CourseCategory.categoryName}
                      </span>
                    )}
                  </div>
                </div>

                {/* Course Title */}
                <h3 className="text-lg font-medium text-gray-200 mb-3 line-clamp-2">
                  {course.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Load More Button */}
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
  );
});

CourseCard.displayName = 'CourseCard';
export default CourseCard;
