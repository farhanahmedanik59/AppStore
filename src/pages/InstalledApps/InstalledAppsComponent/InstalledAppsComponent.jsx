import React, { useEffect, useState } from "react";
import likePng from "../../../assets/icon-review.png";
import ratingPng from "../../../assets/icon-ratings.png";
import downloadPng from "../../../assets/icon-downloads.png";
import { toast, ToastContainer } from "react-toastify";
import Loader from "../../../components/Loader/Loader";
const InstalledAppsComponent = ({ app, setData, handledelete }) => {
  return (
    <div className="sm:flex w-full  rounded-md bg-[#FFFFFF] mt-3 items-center  p-3">
      <div className="flex w-full justify-center sm:justify-normal gap-5 mt-2.5  rounded-md ">
        <div>
          <img src={app.image} className="h-[80px] w-[80px] rounded-md" alt="" />
        </div>
        <div>
          <h1 className=" mt-2">{app.title}</h1>
          <div className="flex items-center gap-4  mt-2  ">
            <span className="flex items-center gap-1">
              <img src={downloadPng} className="h-[16px] w-[16px] inline"></img>
              <h1 className="text-[#00D390]">{app.downloads / 1000}M</h1>
            </span>
            <span className="flex items-center gap-1">
              <img src={ratingPng} className="h-[16px] w-[16px] inline"></img>
              <h1>{app.ratingAvg}</h1>
            </span>
            <h1>{app.size} MB</h1>
          </div>
        </div>
      </div>
      <div className="text-center md:text-start mt-2 md:mt-0">
        <button
          className="btn text-white bg-[#00D390]"
          onClick={() => {
            handledelete(app.id, app.title);
          }}
        >
          {" "}
          Uninstall
        </button>
      </div>
    </div>
  );
};

export default InstalledAppsComponent;
