import { createBrowserRouter } from "react-router-dom";
import AboutUs from "./about-us";
import Contacts from "./contacts";
import Docs from "./docs";
import Home from "./home";
import Partners from "./partners";
import Projects from "./projects";

export const router = createBrowserRouter([
  {
    path: "/1",
    element: <div />,
  },
  {
    path: "/2",
    element: <div />,
  },
  { path: "/", element: <Home /> },
  { path: "/partners", element: <Partners /> },
  { path: "/contacts", element: <Contacts /> },
  { path: "/about-us", element: <AboutUs /> },
  { path: "/docs", element: <Docs /> },
  { path: "/projects", element: <Projects /> },
]);
