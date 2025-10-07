import React from "react";

import { Outlet } from "react-router";
import Navbar from "./Home/Navbar/Navbar";
import Footer from "./Home/Footer/Footer";

const Root = () => {
  return (
    <div>
      <Navbar></Navbar>
      <div className="bg-[#faf9f9]">
        <Outlet></Outlet>
      </div>
      <Footer></Footer>
    </div>
  );
};

export default Root;
