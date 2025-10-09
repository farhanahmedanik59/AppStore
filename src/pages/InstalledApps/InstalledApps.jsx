import React, { useEffect, useState } from "react";
import { useLoaderData } from "react-router";
import { getLocalStorageData } from "../../assets/Utility/localstorage";
import InstalledAppsComponent from "./InstalledAppsComponent/InstalledAppsComponent";
import { toast, ToastContainer } from "react-toastify";

const InstalledApps = () => {
  const [data, setData] = useState([]);
  const alldata = useLoaderData();
  const [store, setStored] = useState([]);
  const storedData = getLocalStorageData();
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const storedApps = alldata.filter((app) => storedData.includes(app.id));
    setData(storedApps);
    setStored(storedApps);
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
  const handledelete = (id, title) => {
    toast(`! ${title} Unistalled From Your Device`);

    const localdata = getLocalStorageData();
    const deleteID = localdata.filter((Id) => Id !== id);
    const storedApps = store.filter((app) => deleteID.includes(app.id));
    setStored(storedApps);
    setData(storedApps);
    const convert = JSON.stringify(deleteID);
    localStorage.setItem("apps", convert);
  };
  const handleSort = (sort) => {
    if (sort === "lowhigh") {
      const sorted = [...store].sort((a, b) => a.downloads - b.downloads);
      setData(sorted);
    } else {
      const sorted = [...store].sort((a, b) => b.downloads - a.downloads);
      setData(sorted);
    }
  };
  return (
    <div className="max-w-[80%] m-auto min-h-[100vh] pb-9">
      <div className="text-center">
        <h1 className="text-[48px] inter font-bold pt-[80px] text-[#001931]">Your Installed Apps</h1>
        <p className="mt-[24px] text-[20px] text-[#627382]">Explore All Trending Apps on the Market developed by us</p>
      </div>
      <div className="mt-[40px]">
        <div className="flex justify-between items-center">
          <h1>({data.length}) Apps Found</h1>
          <select defaultValue="Sort By" className="select">
            <option disabled={true}>Sort By</option>
            <option onClick={() => handleSort("lowhigh")}>Low-High</option>
            <option onClick={() => handleSort("highlow")}>High-Low</option>
          </select>
        </div>
        <div>
          {data.map((app) => (
            <InstalledAppsComponent app={app} setData={setData} key={app.id} handledelete={handledelete}></InstalledAppsComponent>
          ))}
        </div>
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

export default InstalledApps;
