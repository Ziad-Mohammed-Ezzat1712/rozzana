import React from "react";
import logo from "/public/rozzana.jpeg";

import {
  FaFacebookF,
  FaInstagram,
  FaTiktok,
  FaWhatsapp,
  FaPhoneAlt,
  FaLocationArrow,
  FaBookOpen,
  FaTelegramPlane ,
} from "react-icons/fa";
import { SiGmail } from "react-icons/si";


export default function Home() {
  return (
    <div
      className="relative min-h-screen flex flex-col items-center justify-center text-white bg-[#F7EEE5]   bg-center bg-repeat"
    //   style={{ backgroundImage: `url(${bgImage})`,
    //  backgroundSize: "100% 100%", }}
      
    >
      {/* Overlay */}
      {/* <div className="absolute inset-0 md:bg-black/50 bg-black/30 "></div> */}

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center">
        <img
          src={logo}
          alt="logo"
          className="h-67 md:px-10 pr-0 py-0 mb-6.25"
        />

        <h1 className="md:text-4xl text-[#543336] text-2xl font-bold mb-6">مصنع روزانا  </h1>
        <h1 className="md:text-4xl text-[#543336] text-2xl font-bold mb-6">
          طرح بجودة عالية وأسعار جملة
شحن لجميع المحافظات
        </h1>

        <div className="flex flex-col gap-4 w-64 my-4">
   
          <a
            href="https://www.facebook.com/Rozana010299848542351"
            target="_blank"
            className="flex items-center font-semibold hover:font-bold justify-center gap-3 bg-blue-600 py-3 rounded-lg hover:scale-105 transition"
          >
            {" "}
            <FaFacebookF size={20} /> فيس بوك{" "}
          </a>{" "}
          <a
            href="https://www.instagram.com/rozanascarf2020?igsh=em15N3MwN3NoaDFj"
            target="_blank"
            className="flex items-center font-semibold hover:font-bold justify-center gap-3 bg-linear-to-r from-pink-600 to-yellow-500 py-3 rounded-lg hover:scale-105 transition"
          >
            {" "}
            <FaInstagram size={20} /> انستجرام{" "}
          </a>{" "}
          <a
            href="https://www.tiktok.com/@rozanzwqtqe?_r=1&_t=ZS-98d9bxQ62gG"
            target="_blank"
            className="flex items-center font-semibold hover:font-bold justify-center gap-3 bg-black py-3 rounded-lg hover:scale-105 transition"
          >
            {" "}
            <FaTiktok size={20} /> تيك توك{" "}
          </a>{" "}
          <a
            href="https://t.me/+TcD1UvPu8FI0YWE0"
            target="_blank"
            className="flex items-center font-semibold hover:font-bold justify-center gap-5 bg-[#063f78] py-3 rounded-lg hover:scale-105 transition"
          >
            {" "}
            <FaTelegramPlane  size={22} /> تيليجرام{" "}
          </a>{" "}
        
        </div>
      </div>
    </div>
  );
}
