import React from "react";
import Container from "../Container";
import { FaArrowLeft } from "react-icons/fa6";
import ProfileCard from "./ProfileCard";

const Profile = () => {
  return (
    <>
      <Container>
        <div className="flex  mt-6">
          <button className="relative cursor-pointer flex gap-1.5 py-2 font-medium px-8 items-center justify-center rounded-lg overflow-hidden bg-[#14a852] text-white shadow-2xl transition-all before:absolute before:h-0 before:w-0 before:rounded-full before:bg-orange-600 before:duration-500 before:ease-out hover:shadow-orange-600 hover:before:h-56 hover:before:w-56">
            <FaArrowLeft className="relative " />
            <span className="relative z-10">Login</span>
          </button>
        </div>
        <h1
          className="font-Libre font-bold text-5xl text-center text-[#2a003e] 
         pt-4"
        >
          Profile Info
        </h1>
        <div className=" flex justify-center gap-5 py-7">
          <div className="w-[250px] text-white space-y-2 py-5 rounded-[10px] h-[150px] text-center shadow-[-10px_-10px_30px_4px_rgba(0,0,0,0.1),_10px_10px_30px_4px_rgba(45,78,255,0.15)] bg-gradient-to-r from-violet-600 to-indigo-600">
            <h4 className="text-white text-2xl font-bold">My Info</h4>{" "}
            <p>Debasish</p> <h5>01729100528</h5>
          </div>
          <div className="w-[250px] text-white space-y-2 py-5 rounded-[10px] h-[150px] text-center bg-gradient-to-r from-teal-500 to-sky-600">
            <h4 className="text-white text-2xl font-bold">Admin</h4>{" "}
            <p>Srijon Sarker</p> <h5>01316179153</h5>
          </div>
          <div className="w-[250px] text-white space-y-2 py-5 rounded-[10px] h-[150px] text-center bg-gradient-to-r from-fuchsia-500 to-rose-400">
            <h4 className="text-white text-2xl font-bold">Team Leader</h4>{" "}
            <p>Montosh Joydher</p> <h5>01928710891</h5>
          </div>
        </div>
        <div className="w-[400px] text-white h-28 rounded-[10px] py-5 px-6 bg-gradient-to-r from-pink-900 to-indigo-700 flex gap-6 text-[18px] mt-4">
          <div>
            <label className="block" for="start">
              Start date:
            </label>
            <input type="date" min="2014-09-08 " className="border-2 py-1 px-1 rounded-[10px] bg-[#34495e]" />
          </div>
          <div>
            <label className="block" for="start">
             End date:
            </label>
            <input type="date" min="2014-09-08 " className="border-2 py-1 px-1 rounded-[10px] bg-[#34495e]" />
          </div>
        </div>
       <div className="mt-5 flex flex-wrap gap-5 py-10 ">
         <ProfileCard className='bg-amber-600' valid='Today Valid'/>
         <ProfileCard className='bg-[#474787]' valid='Today Invalid'/>
         <ProfileCard className='bg-[#82589F]' valid='Range Valid'/>
         <ProfileCard className='bg-[#FC427B]' valid='Range Invalid'/>
       </div>
      </Container>
    </>
  );
};

export default Profile;
