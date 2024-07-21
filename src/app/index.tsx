import { router } from "pages";
import { RouterProvider } from "react-router-dom";
import "reflect-metadata";
import { DefaultLayout } from "widgets/default-layout";
import "./index.css";

const App = () => {
  return (
    <DefaultLayout>
      <RouterProvider router={router} />
    </DefaultLayout>
  );
};

export default App;
