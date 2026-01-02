import { Routes, Route, Navigate } from "react-router-dom";

import DashboardLayout from "../layouts/DashboardLayout";


import MealCategory from "../pages/masters/MealCategory";
import Tax from "../pages/masters/Tax";
import Coupon from "../pages/masters/Coupon";
import Tags from "../pages/masters/Tags";

import KitchenList from "../pages/kitchen/KitchenList";
import KitchenDetail from "../pages/kitchen/KitchenDetail";

import UserList from "../pages/users/UserList";
import UserDetail from "../pages/users/UserDetail";
import Dashboard from "../pages/dashboard/Dashboard";



import SupportList from "../pages/support/SupportList";
import SupportDetail from "../pages/support/SupportDetail";
import Login from "../pages/auth/Login";
import OrderDetail from "../pages/orders/OrderDetails";

export default function AppRoutes() {
  const isLoggedIn = true; // later replace with auth logic

  return (
    <Routes>
      <Route path="/login" element={<Login />} />

      <Route
        path="/"
        element={isLoggedIn ? <DashboardLayout /> : <Navigate to="/login" />}
      >
        <Route index element={<Dashboard />} />

        <Route path="meal-category" element={<MealCategory />} />
        <Route path="tax" element={<Tax />} />
        <Route path="coupon" element={<Coupon />} />
        <Route path="tags" element={<Tags />} />

        <Route path="kitchens" element={<KitchenList />} />
        <Route path="kitchens/:id" element={<KitchenDetail />} />

        <Route path="users" element={<UserList />} />
        <Route path="users/:id" element={<UserDetail />} />

        <Route path="orders/:id" element={<OrderDetail />} />

        <Route path="support" element={<SupportList />} />
        <Route path="support/:id" element={<SupportDetail />} />
      </Route>
    </Routes>
  );
}
