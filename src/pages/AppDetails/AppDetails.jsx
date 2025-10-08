import axios from "axios";
import React, { useEffect, useState } from "react";
import { useLoaderData, useParams } from "react-router";
import downloadPng from "../../assets/icon-downloads.png";
import ratingPng from "../../assets/icon-ratings.png";
import likePng from "../../assets/icon-review.png";

const AppDetails = () => {
  const { id } = useParams();
  const data = useLoaderData();

  const app = data.find((singleApp) => singleApp.id === parseInt(id));
  console.log(app);
  return (
    <div className="max-w-[80%] m-auto  ">
      <div className="flex ">
        <img src={app.image} className="h-[350px] w-[350px]" alt="" />
        <div className="ml-[40px] w-full">
          <div className="w-full">
            <h1 className="text-[32px] inter font-bold">{app.title}</h1>
            <h1 className="text-[#627382] font-bold">{app.companyName}</h1>
            <hr className="mt-[40px]" />
          </div>
          <div className="mt-[40px]">
            <div>
              <img src={downloadPng} alt="" />
              <h1 className="inter text-[#001931] mt-4">Downloads</h1>
              <h1 className="text-[#001931] inter font-extrabold text-[40px]">{app.downloads / 1000}M</h1>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AppDetails;
