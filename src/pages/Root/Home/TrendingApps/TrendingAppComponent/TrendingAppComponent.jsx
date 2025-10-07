import React from "react";
import { Link } from "react-router";
import downloadIcon from "../../../../../assets/icon-downloads.png";
import ratingIcon from "../../../../../assets/icon-ratings.png";
const TrendingAppComponent = ({ singleApp }) => {
  const downloads = singleApp.downloads / 1000;
  const { image, title, ratingAvg, description, id } = singleApp;
  return (
    <Link to={`/apps/${id}`}>
      <div className="card bg-base-100  shadow-sm">
        <figure className="p-4 ">
          <img src={image} className="h-90 w-full shadow-sm rounded-md" alt={description} />
        </figure>
        <div className="card-body">
          <div>
            <p className="text-[20px] inter text-[#001931]">
              {title}: {description}
            </p>
          </div>

          <div className="card-actions flex justify-between ">
            <div className="flex gap-1 text-[#00D390] bg-[#F1F5E8] p-1.5 rounded-md">
              <img src={downloadIcon} className="h-5 w-5" alt="" />
              <h1>{downloads}M</h1>
            </div>
            <div className="flex gap-1 p-1.5 rounded-md text-[#FF8811] bg-[#FFF0E1]">
              <img src={ratingIcon} className="h-5 w-5" alt="" />
              <h1>{ratingAvg}</h1>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default TrendingAppComponent;
