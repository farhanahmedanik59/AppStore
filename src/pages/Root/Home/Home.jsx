import { faAppStore } from "@fortawesome/free-brands-svg-icons";
import { faGooglePlay } from "@fortawesome/free-brands-svg-icons/faGooglePlay";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React from "react";
import heropng from "../../../assets/hero.png";
import { Link } from "react-router";
import TrendingApps from "./TrendingApps/TrendingApps";
const Home = () => {
  return (
    <div className="text-center pt-[80px]">
      <h1 className="md:text-[72px] text-5xl inter font-semibold text-[#001931]">
        We Build <br /> <span className="text-[#9F62F2]">Productive</span> Apps
      </h1>
      <p className="text-[#627382] mt-4">
        At HERO.IO, we craft innovative apps designed to make everyday life simpler, smarter, and more exciting. <br />
        Our goal is to turn your ideas into digital experiences that truly make an impact
      </p>
      <div className="mt-[30px] flex justify-center gap-2">
        <Link to={"https://play.google.com"}>
          <button className="btn">
            <span className="text-blue-700">
              <FontAwesomeIcon icon={faGooglePlay}></FontAwesomeIcon>
            </span>{" "}
            Google Pay
          </button>
        </Link>
        <Link to={"https://www.apple.com/app-store/"}>
          <button className="btn">
            <span className="text-blue-800">
              {" "}
              <FontAwesomeIcon icon={faAppStore}></FontAwesomeIcon>
            </span>{" "}
            App Store
          </button>
        </Link>
      </div>
      <div className="flex justify-center mt-[40px]">
        <img src={heropng} alt="" />
      </div>
      <div className="bg-gradient-to-br from-blue-500 to-purple-600 text-white">
        <h2 className="inter font-extrabold text-[48px] text-center pt-[80px] p-1 ">Trusted by Millions, Built for You</h2>
        <div className="mt-[40px] pb-[80px] flex flex-col md:flex-row justify-center md:gap-[200px] gap-[80px]">
          <div className="text-white">
            <p className="inter">Total Downloads</p>
            <h1 className=" text-[65px] font-extrabold">29.6M</h1>
            <p className="inter">21% more than last month</p>
          </div>
          <div>
            <p className="inter">Total Reviews</p>
            <h1 className=" text-[65px] font-extrabold">906K</h1>
            <p className="inter">46% more than last month</p>
          </div>
          <div>
            <p className="inter">Active Apps</p>
            <h1 className=" text-[65px] font-extrabold">132+</h1>
            <p className="inter">46% more than last month</p>
          </div>
        </div>
      </div>
      <TrendingApps></TrendingApps>
    </div>
  );
};

export default Home;
