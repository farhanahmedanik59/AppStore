import React, { useEffect, useState } from "react";
import TrendingAppComponent from "./TrendingAppComponent/TrendingAppComponent";
import { Link } from "react-router";

const TrendingApps = () => {
  const [appData, setAppdata] = useState([]);
  useEffect(() => {
    const dataApps = fetch("/trendingApp.json")
      .then((res) => res.json())
      .then((data) => setAppdata(data));
  }, []);

  return (
    <div className="max-w-[80%] m-auto ">
      <h1 className="mt-[80px] text-[48px] font-bold inter">Trending Apps</h1>
      <p className="mt-[16px] text-[#627382] inter">Explore All Trending Apps on the Market developed by us</p>
      <div className="mt-[40px] grid grid-cols-1 md:grid-cols-4 gap-4">
        {appData.map((singleApp) => (
          <TrendingAppComponent singleApp={singleApp} key={singleApp.id}></TrendingAppComponent>
        ))}
      </div>
      <Link to={"/apps"}>
        <button className="btn text-white inter bg-gradient-to-r from-purple-500 mb-[80px] to-pink-400 mt-[40px]">Show All</button>
      </Link>
    </div>
  );
};

export default TrendingApps;
