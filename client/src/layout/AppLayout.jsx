import { Outlet } from "react-router";
import Sidebar from "./Sidebar";
import { useEffect } from "react";

export default function AppLayout() {
  useEffect(() => {
    function handleWindowDragOver(event) {
      event.preventDefault();
    }

    function handleWindowDrop(event) {
      event.preventDefault();
    }

    window.addEventListener("dragover", handleWindowDragOver);
    window.addEventListener("drop", handleWindowDrop);

    return () => {
      window.removeEventListener("dragover", handleWindowDragOver);
      window.removeEventListener("drop", handleWindowDrop);
    };
  }, []);

  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      <Sidebar />
      <main className="flex-1 min-w-0 p-6">
        <Outlet />
      </main>
    </div>
  );
}
