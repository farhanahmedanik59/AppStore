import { createBrowserRouter } from "react-router";
import Root from "../pages/Root/Root";
import Home from "../pages/Root/Home/Home";
import AllApps from "../pages/AllApps/AllApps";
import AppDetails from "../pages/AppDetails/AppDetails";
import InstalledApps from "../pages/InstalledApps/InstalledApps";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      {
        index: true,
        Component: Home,
      },
      {
        path: "/apps",
        Component: AllApps,
      },
      {
        path: "/apps/:id",
        errorElement: <div>server error</div>,
        loader: () => fetch("/allApps.json"),
        Component: AppDetails,
      },
      {
        path: "/installedApps",
        Component: InstalledApps,
        loader: () => fetch("/allApps.json"),
      },
    ],
  },
]);
