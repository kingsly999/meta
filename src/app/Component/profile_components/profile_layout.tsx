'use client'
import { useRouter } from "next/navigation";
import Header from "@/app/Component/Header/Header"
import { usePathname } from "next/navigation";
import classNames from "@/app/helper/add_class";


export default function ProfileLayout({
    children
}: { children: any }) {
    const router=useRouter();
    const pathname = usePathname();
    return (
        
        <main
            className={`relative w-full lg:max-w-7xl lg:mx-auto h-auto px-5 md:px-14 lg:px-20 xl:px-0 flex flex-col`}
        >

            <Header  />
            <main className="flex-1 max-h-full w-full   flex flex-row mt-10 gap-5">
         {
             pathname.includes("profile/update")?null:    <section className="hidden md:flex flex-col gap-4 text-white text-sm w-48 my-4 mr-4  cursor-pointer">
               <div onClick={()=>{
                router.push("/profile")
               }} className={classNames("px-2 py-2 rounded-sm hover:bg-[#07598582] cursor-pointer",pathname=="/profile"?"bg-sky-800":"")}>Dashboard</div>
               <div onClick={()=>{
                router.push("/profile/my-achivement")
               }} className={classNames("px-2 py-2 rounded-sm hover:bg-[#07598582]  cursor-pointer",pathname=="/profile/my-achivement"?"bg-sky-800":"")}>Achievement</div>
               <div onClick={()=>{
                router.push("/profile/my-notification")
               }} className={classNames("px-2 py-2 rounded-sm hover:bg-[#07598582] cursor-pointer",pathname=="/profile/my-notification"?"bg-sky-800":"")}>Notification</div>
               <div onClick={()=>{
                router.push("/profile/upcoming-webinar")
               }} className={classNames("px-2 py-2 rounded-sm hover:bg-[#07598582] cursor-pointer",pathname=="/profile/upcoming-webinar"?"bg-sky-800":"")}>Upcoming Webinar</div>
               <div  onClick={()=>{
                router.push("/profile/talk-to-us")
               }} className={classNames("px-2 py-2 rounded-sm hover:bg-[#07598582] cursor-pointer",pathname=="/profile/talk-to-us"?"bg-sky-800":"")}>Talk to us</div>
               <div onClick={()=>{
                router.push("/profile/my-history")
               }} className={classNames("px-2 py-2 rounded-sm hover:bg-[#07598582] cursor-pointer",pathname=="/profile/my-history"?"bg-sky-800":"")}>Purchase History</div>
           </section>
         }
                <section className="flex-1">{children}</section>
            </main>


        </main>

    )
}