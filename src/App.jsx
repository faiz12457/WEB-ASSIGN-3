import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";

import MainLayout from "./layouts/MainLayout";

import Home from "./pages/Home";
import CreateItem from "./pages/CreateItem";
import ViewItems from "./pages/ViewItems";
import SingleItem from "./pages/SingleItem";
import EditItem from "./pages/EditItem";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "/create",
        element: <CreateItem />,
      },
      {
        path: "/items",
        element: <ViewItems />,
      },
      {
        path: "/items/:id",
        element: <SingleItem />,
      },
      {
        path: "/edit/:id",
        element: <EditItem />,
      },
    ],
  },
]);

const App = () => {
  return <RouterProvider router={router} />;
};

export default App;