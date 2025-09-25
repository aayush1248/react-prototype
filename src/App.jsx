import React from "react";
import { Routes, Route } from "react-router-dom";
import Nav from "./components/Nav.jsx";
import StaticPage from "./components/StaticPage.jsx";
import DynamicList from "./components/DynamicList.jsx";
import LoginForm from "./components/LoginForm.jsx";

export default function App() {
  return (
    <div className="container">
      <Nav />
      <Routes>
        <Route path="/" element={<StaticPage />} />
        <Route path="/list" element={<DynamicList />} />
        <Route path="/login" element={<LoginForm />} />
      </Routes>
    </div>
  );
}
