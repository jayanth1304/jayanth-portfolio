import { createBrowserRouter } from "react-router";

import { AppShell } from "./AppShell.jsx";
import { RouteErrorBoundary } from "./RouteErrorBoundary.jsx";
import { HomePage } from "../pages/HomePage/HomePage.jsx";
import { NotFoundPage } from "../pages/NotFoundPage/NotFoundPage.jsx";
import { ProjectPage } from "../pages/ProjectPage/ProjectPage.jsx";
import { ResearchPage } from "../pages/ResearchPage/ResearchPage.jsx";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: AppShell,
    errorElement: <RouteErrorBoundary />,
    children: [
      {
        index: true,
        Component: HomePage,
      },
      {
        path: "work/:slug",
        Component: ProjectPage,
      },
      {
        path: "research/:slug",
        Component: ResearchPage,
      },
      {
        path: "*",
        Component: NotFoundPage,
      },
    ],
  },
]);
