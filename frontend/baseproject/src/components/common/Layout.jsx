import React from "react";
import { Outlet } from "react-router-dom";

import Navbar from "./Navbar";
import Footer from "./Footer";
import NotificationCenter from "./NotificationCenter";

function Layout() {
  return (
    <>
      <Navbar />
      <Outlet />
      <Footer />
      <NotificationCenter />
    </>
  );
}

export default Layout;
