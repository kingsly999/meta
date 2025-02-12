"use client"
import React, { useState, useMemo,useEffect } from "react";
import { CourseData } from "@/app/utils/api";
import { useSearchParams } from "next/navigation";
import { MdDelete } from "react-icons/md";

interface SidebarProps {
  onFilter: (partnerId: number | null, technology: string | null, hub: number | null) => void;
  courses: CourseData[];
  onSearch: (query: string) => void;
  setCurrentPage: React.Dispatch<React.SetStateAction<number>>;
  setDisplayedCourses: React.Dispatch<React.SetStateAction<CourseData[]>>;
  setFilteredCourses: React.Dispatch<React.SetStateAction<CourseData[]>>;
  setCurrentFilters: React.Dispatch<React.SetStateAction<any>>;
  coursesPerPage: number;
}

interface Filters {
  partner: number | null;
  HUB:number|null;
  technology: string | null;
  search: string;
}

const Sidebar: React.FC<SidebarProps> = ({
  onFilter,
  courses,
  onSearch,
  setCurrentPage,
  setDisplayedCourses,
  setFilteredCourses,
  setCurrentFilters,
  coursesPerPage,
}) => {
  const searchParams = useSearchParams();

  // const tech = searchParams.get("technology");
  // const filter = searchParams.get("filter");
  // const hub = searchParams.get("HUB");
  const [filters, setFilters] = useState<Filters>({
    partner: null,
    technology: null,
    search: "",
    HUB: null,
  });

  useEffect(() => {
    const tech = searchParams.get("technology");
    const partner = searchParams.get("filter");
    const hub = searchParams.get("HUB");

    setFilters({
      partner: partner ? Number(partner) : null,
      technology: tech || null,
      search: "",
      HUB: hub ? Number(hub) : null,
    });
  }, [searchParams]);

  const { partners, technologies,HUB } = useMemo(() => {
    const partnerMap: Record<number, string> = {};
    const hubnum: Record<number, string> = {};
    const techSet = new Set<string>();

    courses.forEach((course: CourseData) => {
      if (course.Partner) {
        partnerMap[course.Partner.partnerId] = course.Partner.partnerName;
      }
      if (course.Academic) {
        hubnum[course.Academic.academicsId]=course.Academic.academicsName
      }
    });

    const relevantCourses = filters.partner
      ? courses.filter(
          (course) => course.Partner?.partnerId === filters.partner
        )
      : courses;

    relevantCourses.forEach((course: CourseData) => {
      if (course.CourseCategory?.categoryName) {
        techSet.add(course.CourseCategory.categoryName);
      }
    });

    return {
      partners: Object.entries(partnerMap).map(([id, name]) => ({
        id: Number(id),
        name,
      })),
      technologies: Array.from(techSet),
      HUB: Object.entries(hubnum).map(([id, name]) => ({
        id: Number(id),
        name,
      })),
    };
  }, [courses, filters.partner]);

  const handleFilterChange = (
    type: keyof Filters,
    value: string | number | null
  ) => {
    const newFilters = { ...filters };
  
    if (type === "HUB") {
      newFilters.HUB = value as number | null;
      newFilters.partner = null;
      newFilters.technology = null;
    } else if (type === "partner") {
      newFilters.partner = value as number | null;
      newFilters.technology = null;
    } else if (type === "technology") {
      newFilters.technology = value as string | null;
    } else {
      newFilters.search = value as string;
    }
  
    setFilters(newFilters);
  
    if (type === "search") {
      onSearch(newFilters.search);
    } else {
      
      onFilter(newFilters.partner, newFilters.technology, newFilters.HUB);
    }
  };
  
  
  const handleReset = () => {
    setFilters({ partner: null, technology: null, search: "",HUB:null });
    onSearch("");
    onFilter(null,null,null);
    setFilteredCourses(courses);
    setDisplayedCourses(courses.slice(0, coursesPerPage));
    setCurrentPage(1);
    setCurrentFilters({
      partnerId: null,
      technology: null,
      hub:null
    });
  };

  return (
    <div className="p-2 md:p-6 bg-gray-850 rounded-2xl shadow-lg border border-gray-750 sticky top-24 w-40 md:w-72">
      <div className="flex justify-between items-center mb-2 flex-col md:flex-row">
        <h2 className="text-xl font-bold text-gray-200 ">Course Filters</h2>
        <button
          onClick={handleReset}
          className="rounded-xl p-2  border-lavender-700/50 text-purple-300 hover:bg-lavender-900/20 transition-all hover:underline"
        >
          Clear All{" "}
        </button>
      </div>

      <div className="mb-6">
        <div className="relative">
          <input
            type="text"
            placeholder="Search courses..."
            value={filters.search}
            onChange={(e) => handleFilterChange("search", e.target.value)}
            className="w-full pl-10 pr-4 py-3 rounded-xl bg-gray-700 border-gray-600 text-gray-200 placeholder-gray-400 focus:border-lavender-500 focus:ring-2 focus:ring-lavender-600/25 transition-all"
          />
          <svg
            className="absolute left-3 top-3.5 h-5 w-5 text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </div>
      </div>

      <div className="h-96 overflow-y-auto p-2 custom-scrollbar">
      <div className="mb-6  p-1">
          <h3 className="text-lg font-semibold text-center text-black bg-purple-400 rounded-sm p-2 uppercase tracking-wider mb-3">
            HUB
          </h3>
          <div className="space-y-2">
            {HUB.map((hub) => (
              <button
                key={hub.id}
                onClick={() => handleFilterChange("HUB", hub.id)}
                className={`w-full text-left text-xs md:text-base px-2 py-2.5 rounded-xl transition-all ${
                  filters.HUB === hub.id
                    ? "bg-white text-lavender-200 font-medium border border-lavender-700"
                    : "text-gray-300 hover:text-white hover:font-bold"
                }`}
              >
                {hub.name}
              </button>
            ))}
          </div>
        </div>
        <div className="mb-6  p-1">
          <h3 className="text-lg text-center font-semibold text-black bg-purple-400 rounded-sm p-2 uppercase tracking-wider mb-3">
            Partner
          </h3>
          <div className="space-y-2">
            {partners.map((partner) => (
              <button
                key={partner.id}
                onClick={() => handleFilterChange("partner", partner.id)}
                className={`w-full text-left px-4 py-2.5 rounded-xl transition-all ${
                  filters.partner === partner.id
                    ? "bg-white text-lavender-200 font-medium border border-lavender-700"
                    : "text-gray-300 hover:text-white hover:font-bold"
                }`}
              >
                {partner.name}
              </button>
            ))}
          </div>
        </div>

        <div className="mb-6">
          <h3 className="text-lg font-semibold text-center  bg-purple-400 rounded-sm p-2  uppercase tracking-wider mb-3">
            Technology
          </h3>
          <div className="space-y-2 ">
            {technologies.map((technology) => (
              <button
                key={technology}
                onClick={() => handleFilterChange("technology", technology)}
                className={`w-full text-left px-4 py-2.5 rounded-xl transition-all ${
                  filters.technology === technology
                    ? "bg-white text-lavender-200 font-medium border border-lavender-700"
                    : "text-gray-300 hover:text-white hover:font-bold"
                }`}
              >
                {technology}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
