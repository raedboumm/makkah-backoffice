import React from "react";
import "./Sidebar.css";
import {
  BarChart3,
  FileText,
  Video,
  Play,
  Image,
  MessageSquare,
  Users,
  Settings,
} from "lucide-react";
import { NavLink } from "react-router-dom";

const menuItems = [
  { id: "dashboard", label: "لوحة التحكم", icon: BarChart3, to: "/" },
  { id: "articles", label: "المقالات", icon: FileText, to: "/articles" },
  { id: "videos", label: "الفيديوهات", icon: Video, to: "/videos" },
  { id: "live", label: "البث المباشر", icon: Play, to: "/live" },
  { id: "media", label: "مكتبة الوسائط", icon: Image, to: "/media" },
  { id: "comments", label: "التعليقات", icon: MessageSquare, to: "/comments" },
  { id: "users", label: "المستخدمين", icon: Users, to: "/users" },
  { id: "settings", label: "الإعدادات", icon: Settings, to: "/settings" },
];

const Sidebar = ({ isOpen }) => {
  return (
    <aside className={`cms-sidebar ${isOpen ? "open" : ""}`} dir="rtl">
      <nav className="sidebar-nav">
        {menuItems.map((item) => (
          <NavLink
            key={item.id}
            to={item.to}
            className={({ isActive }) =>
              isActive ? "sidebar-item active" : "sidebar-item"
            }
            end
          >
            <item.icon size={20} />
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;
