import axios from "axios";
import React, { useEffect, useState } from "react";
import TrendingAppComponent from "../Root/Home/TrendingApps/TrendingAppComponent/TrendingAppComponent";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

const AllApps = () => {
  {
    window.scrollTo(0, 0);
  }
  const [allData, setAllData] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [search, setSearch] = useState("");
  const [loader, setLoader] = useState(true);
  useEffect(() => {
    const load = async () => {
      setLoader(true);
      const res = await axios.get("/allApps.json");
      const data = res.data;
      setAllData(data);
      setLoader(false);
    };
    load();
  }, []);

  const handleSearch = (e) => {
    setLoader(true);
    const inputValue = e.target.value;
    setTimeout(() => {
      const match = allData.filter((appdata) => appdata.title.toLowerCase().includes(inputValue.toLowerCase()));
      setFiltered(match);
      setSearch(inputValue);
      setLoader(false);
    }, 200);
  };
  const [loading, setLoading] = useState(true);
  useEffect(() => {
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
    <div className="min-h-[100vh]">
      <h1 className="text-[48px] text-[#001931] text-center font-bold inter pt-[80px]">Our All Applications</h1>
      <p className="text-[#627382] text-center inter mt-[16px]">Explore All Apps on the Market developed by us. We code for Millions</p>
      <div className="flex justify-between max-w-[80%] m-auto items-center">
        <h1 className="text-[#001931] text-[24px] font-semibold">({search.length > 0 ? filtered.length : allData.length}) Apps Found</h1>
        <div>
          <label className="input">
            <svg className="h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
              <g strokeLinejoin="round" strokeLinecap="round" strokeWidth="2.5" fill="none" stroke="currentColor">
                <circle cx="11" cy="11" r="8"></circle>
                <path d="m21 21-4.3-4.3"></path>
              </g>
            </svg>
            <input type="Search Apps" onChange={handleSearch} className="grow" placeholder="Search" />
          </label>
        </div>
      </div>
      {loader ? <span className="loading loading-dots loading-xl h-[100vh] flex justify-center m-auto"></span> : ""}

      <div className={loader ? "hidden" : ""}>
        {search.length === 0 ? (
          <div className="grid md:grid-cols-4 grid-cols-1 max-w-[80%] m-auto gap-4 pt-4  pb-7">
            {allData.map((singleApp) => (
              <TrendingAppComponent singleApp={singleApp} key={singleApp.id}></TrendingAppComponent>
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <h1 className="md:text-6xl font-bold h-[62vh] flex items-center justify-center">No Apps Found</h1>
        ) : (
          <div className="grid md:grid-cols-4 grid-cols-1 max-w-[80%] m-auto gap-4 pt-4 pb-7">
            {" "}
            {filtered.map((singleApp) => (
              <TrendingAppComponent singleApp={singleApp} key={singleApp.id}></TrendingAppComponent>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AllApps;
