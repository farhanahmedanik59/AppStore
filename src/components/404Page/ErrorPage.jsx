import React from "react";
import errorpage from "../../assets/App-Error.png";
import { Link } from "react-router";
const ErrorPage = () => {
  return (
    <div className="pb-23 pt-6 flex flex-col justify-center items-center">
      <div className="text-center">
        <img src={errorpage} alt="" />
        <h1 className="text-[#001931] mt-[24px]">Oops, page not found!</h1>
        <p className="text-[#627382] mt-8 ">The page you are looking for is not available.</p>
        <Link to={"/"}>
          <button className=" mt-3 bg-[#632EE3] btn text-white">Go Back!</button>
        </Link>
      </div>
    </div>
  );
};

export default ErrorPage;
