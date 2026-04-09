import { createBrowserRouter } from "react-router";
import { Root } from "./pages/Root";
import Home from "./pages/Home";
import Emergency from "./pages/Emergency";
import MedicalServices from "./pages/MedicalServices";
import Knowledge from "./pages/Knowledge";
import Report from "./pages/Report";
import Profile from "./pages/Profile";
import Login from "./pages/Login";
import Notifications from "./pages/Notifications";
import Equipment from "./pages/Equipment";
import EmergencyResponse from "./pages/EmergencyResponse";
import Complaints from "./pages/Complaints";
import HealthRecords from "./pages/HealthRecords";
import NotFound from "./pages/NotFound";

import SearchResults from "./pages/SearchResults";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: Home },
      { path: "search-results", Component: SearchResults },
      { path: "emergency", Component: Emergency },
      { path: "medical", Component: MedicalServices },
      { path: "knowledge", Component: Knowledge },
      { path: "report", Component: Report },
      { path: "profile", Component: Profile },
      { path: "login", Component: Login },
      { path: "notifications", Component: Notifications },
      { path: "equipment", Component: Equipment },
      { path: "emergency-response", Component: EmergencyResponse },
      { path: "complaints", Component: Complaints },
      { path: "health-records", Component: HealthRecords },
      { path: "*", Component: NotFound },
    ],
  },
]);