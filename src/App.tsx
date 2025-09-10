import React from "react";
import { Link, Outlet } from "react-router-dom";
import Header from "./pages/Bai6/Header";
import CustomLink from "./pages/Bai7/CustomLink";

export default function App() {
  return (
    <div>
      <Link to="/" style={{ marginRight: "10px" }}>
        Home
      </Link>
      <Link to="/about" style={{ marginRight: "10px" }}>
        About
      </Link>
      <Link to="/contact">Contact</Link>
      <hr />

      <Link to="/contacts">Contacts</Link>
      <hr />
      <Header></Header>
      <hr />
      <CustomLink />
      <hr />
      <Link to="/users">Danh sách Users</Link>
      <hr />

      <Link to="/register" style={{ marginRight: "10px" }}>Đăng ký</Link>
      <Link to="/login">Đăng nhập</Link>
      <Outlet></Outlet>
    </div>
  );
}