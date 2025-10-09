import React from "react";
import page404 from "../../assets/error-404.png";
import { Link } from "react-router";
const Page404 = () => {
  return (
    <div className="pb-25  flex flex-col justify-center items-center">
      <div className="text-center">
        <img src={page404} alt="" />
        <h1 className="text-[#001931] mt-[24px]">Oops, page not found!</h1>
        <p className="text-[#627382] mt-8 ">The page you are looking for is not available.</p>
        <Link to={"/"}>
          <button className=" mt-3 bg-[#632EE3] btn text-white">Go Back!</button>
        </Link>
      </div>
    </div>
  );
};

export default Page404;
