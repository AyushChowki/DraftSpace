import "./App.css";
import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import authService from "./appwrite/auth";
import { login, logout } from "./store/authSlice";
import { Footer, Header } from "./components";
import { Outlet } from "react-router-dom";

function App() {
  const [loading, setLoading] = useState(true);
  const dispatch = useDispatch();

  useEffect(() => {
    authService
      .getCurrentUser()
      .then((userData) => {
        if (userData) {
          dispatch(login({ userData }));
        } else {
          dispatch(logout());
        }
      })
      .finally(() => setLoading(false));
  }, []);

  return !loading ? (
    <div className="min-h-screen w-full flex flex-col bg-slate-50">
      <Header />
      <main className="w-full flex-1 px-4 sm:px-8 lg:px-12 py-8"> {/* EDITED: adjusted side padding */}
        <Outlet />
      </main>
      <Footer />
    </div>
  ) : null;
}

export default App;