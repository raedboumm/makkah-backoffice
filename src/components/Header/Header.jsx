import React, { useState, useEffect } from "react";
import "./Header.css";
import { Menu, MessageSquare, Search, Sun, Moon, User } from "lucide-react";
import { setDarkMode, initTheme } from '../../utils/theme';
import smallIcon from "../../assets/smallIcon.png";

const Header = ({ toggleSidebar }) => {
    const [dark, setDark] = useState(false);

    useEffect(() => {
        initTheme();
        const d = localStorage.getItem('cms-dark') === '1';
        setDark(d);
        const toggle = document.getElementById('hdr-dark-toggle');
        if (toggle) toggle.checked = d;
    }, []);

    return (
        <header className="cms-header" dir="rtl">
            <div className="header-inner">
                <div className="header-left">
                    <button className="menu-btn" onClick={toggleSidebar}>
                        <Menu size={22} />
                    </button>

                    <div className="logo-box">
                        <div className="logo-icon">
                            <img src={smallIcon} alt="Makkah TV" />
                        </div>
                        <div className="logo-text">
                            <h1>مكة TV</h1>
                            <p>نظام إدارة المحتوى</p>
                        </div>
                    </div>
                </div>

                <div className="header-right">
                    <button className="notif-btn">
                        <MessageSquare size={20} />
                        <span className="notif-dot"></span>
                    </button>

                    <div className="header-search" role="search" aria-label="بحث">
                        <Search size={16} />
                        <input
                            type="search"
                            placeholder="ابحث..."
                            aria-label="ابحث"
                        />
                    </div>
                    <div className="dark-toggle" title="الوضع الداكن">
                        <input id="hdr-dark-toggle" type="checkbox" onChange={(e) => { setDarkMode(e.target.checked); setDark(e.target.checked); }} />
                        <label htmlFor="hdr-dark-toggle"><Sun size={14} /><Moon size={14} /></label>
                    </div>

                    <div className="user-box">
                        <div className="user-avatar">
                            <User size={18} />
                        </div>
                        <span className="username">عبدالله المحمدي</span>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;
