import React, { useEffect, useState } from "react";
import { useLoaderData } from "react-router";
import { getLocalStorageData } from "../../assets/Utility/localstorage";

const InstalledApps = () => {
  const [data, setData] = useState([]);
  const alldata = useLoaderData();

  useEffect(() => {
    const storedData = getLocalStorageData();
    const storedApps = alldata.filter((app) => storedData.includes(app.id));
    setData(storedApps);
  }, []);

  return (
    <div className="max-w-[80%] m-auto">
      <div className="text-center">
        <h1 className="text-[48px] inter font-bold pt-[80px] text-[#001931]">Your Installed Apps</h1>
        <p className="mt-[24px] text-[20px] text-[#627382]">Explore All Trending Apps on the Market developed by us</p>
      </div>
      <div className="mt-[40px]">
        <div className="flex justify-between items-center">
          <h1>Apps Found</h1>
          <select defaultValue="Sort By Size" className="select">
            <option>Low-High</option>
            <option>High-Low</option>
          </select>
        </div>
        {/* <div className="border">dkjfkdfj</div> */}
        have to make a new component for card
      </div>
    </div>
  );
};

export default InstalledApps;
