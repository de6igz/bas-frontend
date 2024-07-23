import { createBrowserRouter } from "react-router-dom";
import AboutUs from "./about-us";
import Contacts from "./contacts";
import Docs from "./docs";
import Home from "./home";
import Partners from "./partners";
import ProjectItem from "./project-item";
import Projects from "./projects";

export const router = createBrowserRouter([
  { path: "/", element: <Home /> },
  { path: "/partners", element: <Partners /> },
  { path: "/contacts", element: <Contacts /> },
  { path: "/about-us", element: <AboutUs /> },
  { path: "/docs", element: <Docs /> },
  { path: "/projects", element: <Projects /> },
  { path: "/projects/:id", element: <ProjectItem /> },
]);
