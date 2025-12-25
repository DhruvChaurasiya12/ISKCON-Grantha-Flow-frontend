import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, createBrowserRouter, RouterProvider } from "react-router-dom";
import "./index.css";
import App from "./App.jsx";
import { UserProvider } from "./context/UserContext.jsx";
import Login from "./pages/auth/Login.jsx";
import Signup from "./pages/auth/Signup.jsx";


const router = createBrowserRouter([
  {path: "/login", element: <Login />},
  {path: "/signup", element: <Signup />},
  {path: "/", element: <App />},
]);

createRoot(document.getElementById("root")).render(
  <UserProvider>
      <RouterProvider router={router} />
  </UserProvider>
);
