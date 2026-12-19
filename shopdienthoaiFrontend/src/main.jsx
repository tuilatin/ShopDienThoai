import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { DanhMucLoader } from "./components/Home.jsx";
import Home from "./components/Home.jsx";
import Cart from "./components/Cart.jsx";
import Login from "./components/Login.jsx";
import Register from "./components/Register.jsx";
import { loginAction, registerAction } from "./components/authActions.js";
import ErrorPage from "./components/ErrorPage.jsx";
import ProductDetail from "./components/ProductDetail.jsx";
import AdminLayout from "./components/admin/AdminLayout.jsx";
import RequireAdmin from "./components/RequireAdmin.jsx";
import RequireAuth from "./components/RequireAuth.jsx";
import Profile from "./components/Profile.jsx";
import AdminProducts from "./components/admin/AdminProducts.jsx";
import UserLayout from "./components/user/UserLayout.jsx";
import UserProfile from "./components/user/UserProfile.jsx";
import UserOrders from "./components/user/UserOrders.jsx";
import UserOrderDetail from "./components/user/UserOrderDetail.jsx";
import AdminOrders from "./components/admin/AdminOrders.jsx";
import AdminOverview from "./components/admin/AdminOverview.jsx";

import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
  RouterProvider,
} from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";

const routeDenfinitions = createRoutesFromElements(
  <Route path="/" element={<App />}>
    <Route index element={<Home />} loader={DanhMucLoader} />
    <Route path="/login" element={<Login />} action={loginAction} />
    <Route
      path="/register"
      element={<Register />}
      action={registerAction}
      errorElement={<ErrorPage />}
    />
    <Route path="/cart" element={<Cart />} />
    <Route path="/chitietsanpham/:maSanPham" element={<ProductDetail />} />
    <Route element={<RequireAuth />}>
      <Route path="/profile" element={<Profile />} />
      <Route path="/user" element={<UserLayout />}>
        <Route index element={<UserProfile />} />
        <Route path="orders" element={<UserOrders />} />
        <Route path="orders/:orderId" element={<UserOrderDetail />} />
      </Route>
    </Route>
    <Route element={<RequireAdmin />}>
      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<AdminOverview />} />
        <Route path="products" element={<AdminProducts />} />
        <Route path="orders" element={<AdminOrders />} />
      </Route>
    </Route>
    {/* <Route element={<RequireUser />}>
    
    </Route> */}
  </Route>,
);

const appRouter = createBrowserRouter(routeDenfinitions);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AuthProvider>
      <RouterProvider router={appRouter} />
    </AuthProvider>
  </StrictMode>,
);
