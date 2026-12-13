
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";

import {
  createBrowserRouter,
  RouterProvider
} from "react-router-dom";

import Home from "./pages/Home/Home.jsx";
import About from "./pages/About/About.jsx";
import Contact from "./pages/Contact/Contact.jsx";
import Machine from "./pages/Machine/Machine.jsx";
import Services from "./pages/Services/Services.jsx";
import Login from "./pages/Login/Login.jsx";
import Dashboard from "./pages/Dashboard/Dashboard.jsx";
import ProtectedRoute from "./Components/ProtectedRoute/ProtectedRoute.jsx";
import AdminLayout from "./Components/AdminLayout/AdminLayout.jsx";
import Users from "./pages/Dashboard/Users/Users.jsx";
import Drivers from "./pages/Dashboard/Drivers/Drivers.jsx";

import { ParticlesProvider } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { index: true, element: <Home /> },
      { path: "about", element: <About /> },
      { path: "contact", element: <Contact /> },
      { path: "machine", element: <Machine /> },
      { path: "services", element: <Services /> }
    ]
  },

  {
    path: "/login",
    element: <Login />
  },

  {
    element: <ProtectedRoute />,
    children: [
      {
        element: <AdminLayout />,
        children: [
          {
            path: "/dashboard",
            element: <Dashboard />
          },
          {
            path: "/dashboard/users",
            element: <Users />
          },
          {
            path: "/dashboard/machinery",
            element: <div>Machinery Management Page</div>
          },
          {
            path: "/dashboard/bookings",
            element: <div>Booking Management Page</div>
          },
          {
            path: "/dashboard/drivers",
            element: <Drivers />
          },
          {
            path: "/dashboard/payments",
            element: <div>Payment Management Page</div>
          },
          {
            path: "/dashboard/reports",
            element: <div>Reports Page</div>
          },
          {
            path: "/dashboard/settings",
            element: <div>Settings Page</div>
          }
        ]
      }
    ]
  }
]);

const initParticles = async (engine) => {
  await loadSlim(engine);
};

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ParticlesProvider init={initParticles}>
      <RouterProvider router={router} />
    </ParticlesProvider>
  </StrictMode>
);
