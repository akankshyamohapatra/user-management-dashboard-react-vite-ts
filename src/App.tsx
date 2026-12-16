import { Routes, Route, Navigate } from "react-router";

import DashboardLayout from "./components/layout/DashboardLayout";

import Dashboard from "./pages/Dashboard";
import Users from "./pages/Users";
import Settings from "./pages/Settings";

import Profile from "./pages/Profile";

import Login from "./pages/Login";

function App() {
  return (
    <Routes>
      <Route element={<DashboardLayout />}>

        <Route path="/" element={<Navigate to="/dashboard" replace />} />

        <Route path="/dashboard" element={<Dashboard />} />

        <Route path="/users" element={<Users />} />

        <Route path="/settings" element={<Settings />} />

        <Route path="/profile" element={<Profile />} />

      </Route>


      <Route path="/login" element={<Login />} />
    </Routes>
  );
}

export default App;