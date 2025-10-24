import { createBrowserRouter } from "react-router";
import Root from "../Root/Root";
import ErrorPath from "../Pages/ErrorPath";
import Home from "../Components/Home";
import About from "../Components/About";
import Login from "../Auth/Login";
import Register from "../Auth/Register";
import SkillDetails from "../Pages/SkillDetails";
import LoadingPage from "../Components/LoadingPage";
import PrivateRoute from "./PrivateRoute";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    errorElement: <ErrorPath></ErrorPath>,
    children: [
      {
        index: true,
        Component: Home,
        loader: () => fetch("/skills.json"),
        hydrateFallbackElement: <LoadingPage></LoadingPage>,
      },
      {
        path: "/about",
        Component: About,
      },
    ],
  },
  {
    path: "/login",
    Component: Login,
  },
  {
    path: "/register",
    Component: Register,
  },
  {
    path: "/skills-details/:id",

    element: (
      <PrivateRoute>
        <SkillDetails></SkillDetails>
      </PrivateRoute>
    ),
    loader: () => fetch("/skills.json"),
    hydrateFallbackElement: <LoadingPage></LoadingPage>,
  },
]);
