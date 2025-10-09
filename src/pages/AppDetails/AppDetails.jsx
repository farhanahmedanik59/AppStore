import axios from "axios";
import React, { useEffect, useState } from "react";
import { useLoaderData, useParams } from "react-router";
import downloadPng from "../../assets/icon-downloads.png";
import ratingPng from "../../assets/icon-ratings.png";
import likePng from "../../assets/icon-review.png";
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis } from "recharts";
import { addToLocalStorage, getLocalStorageData } from "../../assets/Utility/localstorage";
import { toast, ToastContainer } from "react-toastify";

const AppDetails = () => {
  const [disableButton, setbutton] = useState(false);
  {
    window.scrollTo(0, 0);
  }

  const { id } = useParams();
  const data = useLoaderData();

  const app = data.find((singleApp) => singleApp.id === parseInt(id));
  const barData = app.ratings;
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const data = getLocalStorageData();
    if (data.includes(app.id)) {
      setbutton(true);
    }
    const timer = setTimeout(() => {
      setLoading(false);
    }, 400);
    return () => clearTimeout(timer);
  }, []);
  if (loading) {
    return (
      <div className="flex justify-center text-center items-center h-[80vh]">
        <span className="loading loading-dots loading-xl"></span>
      </div>
    );
  }
  return (
    <div className="bg-[#faf9f9] max-w-[80%] m-auto ">
      <div className="m-auto pt-[80px]  ">
        <div className="flex flex-col md:flex-row ">
          <img src={app.image} className="h-[350px] w-[350px] rounded-md" alt="" />
          <div className="md:ml-[40px] w-full">
            <div className="w-full">
              <h1 className="text-[32px] inter font-bold">{app.title}</h1>
              <h1 className="text-[#627382] font-bold">
                Developed by <span className="text-[#71348d]">{app.companyName}</span>
              </h1>
              <hr className="mt-[40px]  bg-[#2c4a66] h-[1px] border-none" />
            </div>
            <div className="mt-[40px] flex md:flex-row flex-row  md:gap-[70px] gap-5">
              <div>
                <img src={downloadPng} alt="" />
                <h1 className="inter text-[#001931] mt-4">Downloads</h1>
                <h1 className="text-[#001931] inter font-extrabold text-[40px]">{app.downloads / 1000}M</h1>
              </div>
              <div>
                <img src={ratingPng} alt="" />
                <h1 className="inter text-[#001931] mt-4">Average Ratings</h1>
                <h1 className="text-[#001931] inter font-extrabold text-[40px]">{app.ratingAvg}</h1>
              </div>
              <div>
                <img src={likePng} alt="" />
                <h1 className="inter text-[#001931] mt-4">Total Reviews</h1>
                <h1 className="text-[#001931] inter font-extrabold text-[40px]">{app.reviews}</h1>
              </div>
            </div>
            <button
              disabled={disableButton}
              onClick={() => {
                addToLocalStorage(app.id);
                setbutton(true);
                toast(`! ${app.title} Installed Successfylly`);
              }}
              className={`btn bg-[#00D390] text-white mt-5 md:mt-3  `}
            >
              {disableButton ? "Installed" : `Install Now (${app.size} MB)`}
            </button>
          </div>
        </div>
      </div>
      <hr className="mt-[40px] border-none bg-[#2c4a66] h-[1px]" />
      <h1 className="ml-4 mt-[40px] inter text-[#001931] font-semibold">Ratings</h1>
      <div className="w-[100%] h-[400px] mt-[24px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={barData} layout="vertical">
            <Bar dataKey="count" fill="#FF8811"></Bar>
            <XAxis tickLine={false} axisLine={false} type="number" dataKey="count"></XAxis>
            <YAxis tickLine={false} axisLine={false} type="category" dataKey="name"></YAxis>
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div>
        <h1 className="mt-[25px] text-[24px] inter font-semibolds">Description</h1>
        <p className="mt-[24px] inter text-[#627382] text-[20px] pb-[60px]">{app.description}</p>
      </div>
      <ToastContainer
        position="top-right"
        autoClose={2000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={true}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      ></ToastContainer>
    </div>
  );
};

export default AppDetails;
