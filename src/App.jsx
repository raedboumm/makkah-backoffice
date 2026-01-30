import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Layout Components
import Header from "./components/Header/Header";
import Sidebar from "./components/Sidebar/Sidebar";

// Pages
import Dashboard from "./pages/Dashboard/Dashboard";
import Articles from "./pages/Articles/Articles";
import Videos from "./pages/Videos/Videos";
import Live from "./pages/Live/Live";
import Media from "./pages/Media/Media";
import Comments from "./pages/Comments/Comments";
import Users from "./pages/Users/Users";
import Settings from "./pages/Settings/Settings";

// Global Styles
import "./index.css";

const App = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <Router basename="/back-office">
      <div className="cms-container" dir="rtl">

        <Header toggleSidebar={() => setSidebarOpen(!sidebarOpen)} />

        <div className="cms-body">
          <Sidebar isOpen={sidebarOpen} />

          <main className={`cms-main ${sidebarOpen ? "with-sidebar" : ""}`}>
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/articles" element={<Articles />} />
              <Route path="/videos" element={<Videos />} />
              <Route path="/live" element={<Live />} />
              <Route path="/media" element={<Media />} />
              <Route path="/comments" element={<Comments />} />
              <Route path="/users" element={<Users />} />
              <Route path="/settings" element={<Settings />} />
            </Routes>
          </main>
        </div>

      </div>
    </Router>
  );
};

export default App;
