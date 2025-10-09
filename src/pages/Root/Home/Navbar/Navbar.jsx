import React from "react";
import { Link, NavLink } from "react-router";
import logo from "../../../../assets/logo.png";
import { Github } from "lucide-react";

const Navbar = () => {
  return (
    <div className="border-b-[1px]">
      <div className="navbar bg-base-100 px-4 ">
        <div className="navbar-start">
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {" "}
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" />{" "}
              </svg>
            </div>
            <ul tabIndex={0} className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-4 w-52 p-2 shadow">
              <li className="inter font-semibold">
                <NavLink to={"/"}>Home</NavLink>
              </li>
              <li className="inter font-semibold">
                <NavLink to={"/apps"}>Apps</NavLink>
              </li>
              <li className="inter font-semibold">
                <NavLink to={"/installedApps"}>Installation</NavLink>
              </li>
            </ul>
          </div>
          <div>
            <Link to={"/"} className="flex items-center">
              <img src={logo} className="h-[40px] w-[40px]" alt="" />
              <h1 className="text-[#9F62F2] font-bold inter">HERO.IO</h1>
            </Link>
          </div>
        </div>
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1">
            <li className="inter font-semibold">
              <NavLink to={"/"}>Home</NavLink>
            </li>
            <li className="inter font-semibold">
              <NavLink to={"/apps"}>Apps</NavLink>
            </li>
            <li className="inter font-semibold">
              <NavLink to={"/installedApps"}>Installation</NavLink>
            </li>
          </ul>
        </div>
        <div className="navbar-end">
          <Link to={"https://github.com/farhanahmedanik59"} className="btn bg-gradient-to-r from-purple-400 to-purple-600 text-white">
            {" "}
            <Github></Github> Contribute
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
