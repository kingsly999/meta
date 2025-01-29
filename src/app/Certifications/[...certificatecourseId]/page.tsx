'use client'
import React, { useEffect, useState } from 'react';
import { 
    fetchCertificateBySlug, 
    CertificateData, 
    CertificateCourseCostPlan, 
    CertificateCourseItem 
} from '@/app/utils/api';
import Header from '@/app/Component/Header/Header';
import Footer from '@/app/Component/Footer/Footer';
import { usePathname } from "next/navigation";
import SessionForm from '@/app/Component/Course/Form/SessionForm';

const CertificationCourse = () => {
  const [certificateData, setCertificateData] = useState<CertificateData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const pathname = usePathname();  
  let slugParts = pathname.split('/');

  if (slugParts.length > 1) {
    slugParts = slugParts.slice(-2); 
  } else {
    slugParts = slugParts.slice(-1);
  }
  
  let slug = slugParts.join(' ').trim(); 
  slug = decodeURIComponent(slug); 
  slug = slug.replace(/\s+/g, '-').replace(/\//g, '-').toLowerCase(); 
  slug = slug.replace(/^certifications-/i, '');
    
  
  


  useEffect(() => {
    const fetchCertificateData = async () => {

      if (!slug) {
        setError('No course slug provided');
        return;
      }

      try {
        const data = await fetchCertificateBySlug(slug);

        if (data && Object.keys(data).length > 0) {
          setCertificateData(data);
        } else {
          setError('No data found for the provided course.');
        }
      } catch (err) {
        console.error('Error fetching certificate:', err);
        setError('Failed to fetch certificate data');
      }
    };

    fetchCertificateData();
  }, [slug]);

  if (error) {
    return <div className="text-red-500">{error}</div>;
  }

  if (!certificateData) {
    return <div className="text-white">Loading...</div>;
  }
  return (
    <>
      <Header background="black" />
      <main className="min-h-screen">
                <div className="container mx-auto px-4 py-12 ">
                    <div className="flex flex-col lg:flex-row gap- mb-12 border-[0.3px] rounded-xl">
                        <div className="lg:w-1/2">
                            <div className=" p-8 h-full flex flex-col justify-between ">
                                <div className="space-y-6">
                                    <h1 className="text-4xl font-bold text-white leading-tight">{certificateData.title}</h1>
                                    <p className="text-gray-300 text-lg leading-relaxed">{certificateData.description}</p>
                                </div>
                                <div className="mt-8 flex flex-col sm:flex-row items-center gap-4">
                                    <div className="flex items-center gap-2">
                                        <span className="text-gray-400 font-medium">Courses:</span>
                                        <span className="text-purple-400 font-semibold">
                                            {certificateData.CertificateCourseCostPlans?.[0]?.CertificateCourseItems?.length || 0}
                                        </span>
                                    </div>
                                    <button className="w-full sm:w-auto bg-purple-500 text-white px-8 py-3 rounded-lg font-semibold hover:bg-purple-600 transform hover:scale-[1.02] transition-all duration-300 shadow-lg">
                                        Enroll Now
                                    </button>
                                </div>
                            </div>
                        </div>
                        <div className="lg:w-1/2">
                            <SessionForm type={'Certificate'} referenceId={0} referenceCode={''} requestDescription={''}/>
                        </div>
                    </div>

                    <div className="mt-16">
                        <h3 className="text-3xl font-bold text-white mb-8 flex items-center gap-3">
                            <span>Courses</span>
                            <div className="h-1 flex-grow bg-gradient-to-r from-purple-500 to-transparent rounded-full"></div>
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {certificateData?.CertificateCourseCostPlans?.length > 0 ? (
                                certificateData.CertificateCourseCostPlans.flatMap((plan: CertificateCourseCostPlan) => 
                                    plan.CertificateCourseItems.map((item: CertificateCourseItem,index:number) => (
                                        <div 
                                        key={index}
                                            className="w-full border-[0.5px] rounded-2xl cursor-pointer text-white p-[1em] flex flex-col gap-[0.75em] backdrop-blur-[12px] hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300"
                                        >
                                            <h4 className="text-lg font-medium">{item.Course.title}</h4>
                                        </div>
                                    ))
                                )
                            ) : (
                                <div className="col-span-full text-center text-gray-400 py-12">No course items available.</div>
                            )}
                        </div>
                    </div>
                </div>
                <Footer/>
            </main>
    </>
  );
};

export default CertificationCourse;



