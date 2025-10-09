import { createBrowserRouter } from "react-router";
import Root from "../pages/Root/Root";
import Home from "../pages/Root/Home/Home";
import AllApps from "../pages/AllApps/AllApps";
import AppDetails from "../pages/AppDetails/AppDetails";
import InstalledApps from "../pages/InstalledApps/InstalledApps";
import Page404 from "../components/404Page/Page404";
import ErrorPage from "../components/404Page/ErrorPage";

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
        errorElement: <ErrorPage></ErrorPage>,
        loader: () => fetch("/allApps.json"),
        Component: AppDetails,
      },
      {
        path: "/installedApps",
        Component: InstalledApps,
        loader: () => fetch("/allApps.json"),
      },
      {
        path: "*",
        Component: Page404,
      },
    ],
  },
]);
// have to add loader in every page change
