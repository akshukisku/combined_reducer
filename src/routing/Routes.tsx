import { createBrowserRouter } from "react-router-dom";
import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";
import Homepage from "../pages/Homepage";
import HomeWrapper from "../layout/HomeWrapper";
import AdminWrapper from "../layout/admin/AdminWrapper";
import AdminDashboard from "../pages/admin/AdminDashboard";

const Routes = createBrowserRouter([
  {
    path: "/",
    element: <HomeWrapper />,
    children: [
      {
        index: true,
        element: <Homepage />,
      },
      {
        path: "login",
        element: <Login />,
      },
      {
        path: "register",
        element: <Register />,
      },
    ],
  },
  {
    path:"/admin",
    element:<AdminWrapper/>,
    children:[
        {
            path:"dashboard",
            element:<AdminDashboard/>
        }
    ]
  }
]);

export default Routes;
