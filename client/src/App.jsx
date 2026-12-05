import { createBrowserRouter, RouterProvider } from "react-router-dom";

import CustomError from "./pages/CustomError";
import Login from "./pages/Login";
import Hello from "./pages/Hello";
import Home from "./pages/Home";
import Cases from "./pages/Cases";
import Library from "./pages/Library";
import AdminLogin from "./pages/admin/AdminLogin";

if (!process.env.REACT_APP_API_URL) {
  console.log("Похоже не используется .env");
}

const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
    errorElement: <CustomError />,
  },
  {
    path: "cases",
    element: <Cases />,
    errorElement: <CustomError />,
  },
  {
    path: "library",
    element: <Library />,
    errorElement: <CustomError />,
  },
  {
    path: "login",
    element: <Login />,
    errorElement: <CustomError />,
  },
  {
    path: "login/hello",
    element: <Hello />,
    errorElement: <CustomError />,
  },
  {
    path: "admin",
    element: <AdminLogin />,
    errorElement: <CustomError />,
  },
  {
    path: "admin/home",
    element: <Home isEditable={true} />,
    errorElement: <CustomError />,
  },
  {
    path: "*",
    element: <CustomError />,
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;