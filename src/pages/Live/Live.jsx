import React from "react";
import "./Live.css";
import { Play, Clock, Radio } from "lucide-react";

const Live = () => {
  const scheduled = [
    { id: 1, title: "صلاة العشاء من الحرم المكي", time: "19:30", date: "2025-11-13" },
    { id: 2, title: "برنامج في ظلال القرآن", time: "21:00", date: "2025-11-13" },
    { id: 3, title: "صلاة الفجر من الحرم المكي", time: "05:15", date: "2025-11-14" },
  ];

  return (
    <div className="live-page">
      <div className="live-header">
        <h2>البث المباشر</h2>
        <button className="live-start-btn">
          <Play size={16} />
          بدء بث مباشر
        </button>
      </div>

      <div className="live-layout">

        {/* PLAYER */}
        <div className="live-card live-player">
          <div className="live-video-area">
            <span className="live-badge">مباشر الآن</span>
          </div>

          <div className="live-info">
            <h3>البث المباشر - صلاة المغرب من الحرم المكي</h3>
            <div className="live-stats">
              <div>
                <span className="label">المشاهدين الآن</span>
                <span className="value">124,567</span>
              </div>
              <div>
                <span className="label">مدة البث</span>
                <span className="value">02:45:32</span>
              </div>
              <div>
                <span className="label">الجودة</span>
                <span className="value quality">1080p HD</span>
              </div>
            </div>
            <button className="live-end-btn">إنهاء البث</button>
          </div>
        </div>

        {/* SETTINGS */}
        <div className="live-card live-settings">
          <h3>إعدادات البث</h3>

          <div className="form-group">
            <label>عنوان البث</label>
            <input
              type="text"
              defaultValue="البث المباشر - صلاة المغرب من الحرم المكي"
            />
          </div>

          <div className="form-group">
            <label>جودة البث</label>
            <select defaultValue="1080p">
              <option value="1080p">1080p - Full HD</option>
              <option value="720p">720p - HD</option>
              <option value="480p">480p - SD</option>
            </select>
          </div>

          <div className="form-group">
            <label>حفظ البث تلقائياً</label>
            <div className="toggle-row">
              <span>سيتم حفظ البث في المكتبة</span>
              <input  type="checkbox" defaultChecked />
            </div>
          </div>

          <div className="form-group">
            <label>تفعيل التعليقات المباشرة</label>
            <div className="toggle-row">
              <span>السماح للمشاهدين بالتعليق</span>
              <input type="checkbox" defaultChecked />
            </div>
          </div>
        </div>

      </div>

      {/* SCHEDULED */}
      <div className="live-card live-scheduled">
        <div className="scheduled-header">
          <h3>البث المجدول</h3>
          <Radio size={18} />
        </div>

        <div className="scheduled-list">
          {scheduled.map((s) => (
            <div className="scheduled-item" key={s.id}>
              <div className="scheduled-icon">
                <Clock size={20} />
              </div>
              <div className="scheduled-info">
                <h4>{s.title}</h4>
                <span>{s.date} — {s.time}</span>
              </div>
              <button className="scheduled-edit-btn">تعديل</button>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};

export default Live;
