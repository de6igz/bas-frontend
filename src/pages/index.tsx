import { createBrowserRouter } from "react-router-dom";
import Home from "./home";
import Partners from "./partners";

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
]);
