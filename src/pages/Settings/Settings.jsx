import React, { useEffect, useState } from "react";
import "./Settings.css";
import { Settings } from "lucide-react";
import { setAccent, setDarkMode, initTheme } from '../../utils/theme';

const SettingsPage = () => {
    const [selected, setSelected] = useState('#047857');
    const [dark, setDark] = useState(false);

    const palette = ['#A67A52',  '#1d4ed8', '#7e22ce', '#b45309', '#ef4444', '#059669', '#0ea5e9', '#f97316'];

    useEffect(() => {
        initTheme();
        const acc = localStorage.getItem('cms-accent') || '#047857';
        const d = localStorage.getItem('cms-dark') === '1';
        setSelected(acc);
        setDark(d);
    }, []);

    const pickColor = (hex) => {
        setSelected(hex);
        setAccent(hex);
    };

    // palette selection handled by pickColor

    const toggleDark = (e) => {
        const val = e.target.checked;
        setDark(val);
        setDarkMode(val);
    };

    return (
        <div className="settings-page">
            <div className="settings-header">
                <h2>الإعدادات العامة</h2>
                <div className="settings-icon">
                    <Settings size={20} />
                </div>
            </div>

            <div className="settings-grid">

                {/* SITE SETTINGS */}
                <div className="settings-card">
                    <h3>إعدادات الموقع</h3>

                    <div className="form-group">
                        <label>اسم الموقع</label>
                        <input type="text" defaultValue="مكة TV" />
                    </div>

                    <div className="form-group">
                        <label>وصف الموقع</label>
                        <textarea
                            rows={3}
                            defaultValue="قناة مكة المكرمة - بث مباشر من الحرم المكي الشريف"
                        />
                    </div>

                    <div className="form-group">
                        <label>البريد الإلكتروني</label>
                        <input type="email" defaultValue="info@makkahtv.tv" />
                    </div>

                    <button className="settings-save-btn">حفظ التغييرات</button>
                </div>

                {/* APPEARANCE */}
                <div className="settings-card">
                    <h3>إعدادات المظهر</h3>

                    <div className="form-group">
                        <label>اللون الأساسي</label>
                        <div className="color-row">
                            {palette.map((c) => (
                                <button key={c} className={`color-dot ${selected === c ? 'active' : ''}`} onClick={() => pickColor(c)} style={{ background: c }} aria-label={c}></button>
                            ))}
                            <input type="color" className="color-picker" value={selected} onChange={(e) => pickColor(e.target.value)} aria-label="اختر لونا" />
                        </div>
                    </div>

                    <div className="form-group">
                        <label>الخط</label>
                        <select defaultValue="Tajawal">
                            <option value="Tajawal">Tajawal</option>
                            <option value="Cairo">Cairo</option>
                            <option value="Almarai">Almarai</option>
                            <option value="Noto Sans Arabic">Noto Sans Arabic</option>
                        </select>
                    </div>

                    <div className="form-group">
                        <label>الوضع الليلي</label>
                        <div className="toggle-row-settings">
                            <span>تفعيل المظهر الداكن</span>
                            <input type="checkbox" checked={dark} onChange={toggleDark} />
                        </div>
                    </div>

                </div>

            </div>
        </div>
    );
};

export default SettingsPage;
