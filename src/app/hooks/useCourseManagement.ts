import { useState, useEffect } from 'react';
import { CourseData, fetchCourses } from '@/app/utils/api';
 
export const useCourseManagement = (coursesPerPage: number) => {
  const [courses, setCourses] = useState<CourseData[]>([]);
  const [filteredCourses, setFilteredCourses] = useState<CourseData[]>([]);
  const [displayedCourses, setDisplayedCourses] = useState<CourseData[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const readmoreValue = sessionStorage.getItem("Readmore");
  const [currentFilters, setCurrentFilters] = useState({
    partnerId: null as number | null,
    technology: readmoreValue as string | null,
  });
 
  useEffect(() => {
    const getCourses = async () => {
      const fetchedCourses = await fetchCourses();
      setCourses(fetchedCourses);
 
      const defaultFilteredCourses = fetchedCourses.filter(
        (course) => course.CourseCategory?.categoryName === readmoreValue
      );
      setFilteredCourses(defaultFilteredCourses);
      setDisplayedCourses(defaultFilteredCourses.slice(0, coursesPerPage));
    };
 
    getCourses();
  }, [coursesPerPage]);
 
  useEffect(() => {
    const applyFilters = () => {
      let filtered = courses;
      sessionStorage.removeItem("Readmore");
      if (currentFilters.partnerId !== null) {
        filtered = filtered.filter(
          (course) => course.Partner?.partnerId === currentFilters.partnerId
        );
      }
 
      if (currentFilters.partnerId === null && currentFilters.technology !== null) {
        filtered = filtered.filter(
          (course) => course.CourseCategory?.categoryName === currentFilters.technology
        );
      }
      if (searchQuery) {
        filtered = filtered.filter((course) =>
          course.title.toLowerCase().includes(searchQuery.toLowerCase())
        );
      }
 
      setFilteredCourses(filtered);
      setDisplayedCourses(filtered.slice(0, coursesPerPage));
      setCurrentPage(1);
    };
 
    applyFilters();
  }, [courses, currentFilters, searchQuery, coursesPerPage]);
 
  const handleLoadMore = () => {
    const nextPage = currentPage + 1;
    const startIndex = (nextPage - 1) * coursesPerPage;
    const endIndex = startIndex + coursesPerPage;
    setDisplayedCourses((prev) => [
      ...prev,
      ...filteredCourses.slice(startIndex, endIndex),
    ]);
    setCurrentPage(nextPage);
  };
 
  const handleFilter = (partnerId: number | null, technology: string | null) => {
    setCurrentFilters({
      partnerId: partnerId !== null ? partnerId : null,
      technology: partnerId === null ? technology : null,
    });
  };
 
  const handleSearch = (query: string) => {
    setSearchQuery(query);
  };
 
  return {
    courses,
    filteredCourses,
    displayedCourses,
    handleLoadMore,
    handleFilter,
    handleSearch,
    hasMore: displayedCourses.length < filteredCourses.length,
  };
};
 
 