import React from "react";
import "./Users.css";
import { Users, Plus, Edit2, Trash2 } from "lucide-react";

const UsersPage = () => {
  const users = [
    {
      id: 1,
      name: "عبدالله المحمدي",
      email: "abdullah@makkahtv.tv",
      role: "SuperAdmin",
      status: "نشط",
      lastSeen: "الآن",
    },
    {
      id: 2,
      name: "أحمد العمري",
      email: "ahmed@makkahtv.tv",
      role: "محرر",
      status: "نشط",
      lastSeen: "منذ 5 دقائق",
    },
    {
      id: 3,
      name: "فاطمة السعيد",
      email: "fatima@makkahtv.tv",
      role: "محرر",
      status: "نشط",
      lastSeen: "منذ ساعة",
    },
    {
      id: 4,
      name: "محمد الغامدي",
      email: "mohammed@makkahtv.tv",
      role: "admin",
      status: "غير نشط",
      lastSeen: "منذ 3 أيام",
    },
  ];

  return (
    <div className="users-page">
      <div className="users-header">
        <h2>إدارة المستخدمين</h2>
        <button className="add-user-btn">
          <Plus size={16} />
          إضافة مستخدم
        </button>
      </div>

      <div className="users-summary">
        <div className="summary-item">
          
          <div className="summary-text">
            <h3><Users size={22} />{users.length}</h3>
            <span>إجمالي المستخدمين</span>
          </div>
        </div>
      </div>

      <div className="users-table-wrapper">
        <table className="users-table">
          <thead>
            <tr>
              <th>الاسم</th>
              <th>البريد الإلكتروني</th>
              <th>الدور</th>
              <th>الحالة</th>
              <th>آخر نشاط</th>
              <th>الإجراءات</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id}>
                <td>
                  <div className="user-name-cell">
                    <div className="user-avatar">
                      {u.name.charAt(0)}
                    </div>
                    <span>{u.name}</span>
                  </div>
                </td>
                <td>{u.email}</td>
                <td>
                  <span className="user-role">{u.role}</span>
                </td>
                <td>
                  <span
                    className={
                      u.status === "نشط"
                        ? "user-status active"
                        : "user-status inactive"
                    }
                  >
                    {u.status}
                  </span>
                </td>
                <td>{u.lastSeen}</td>
                <td>
                  <div className="user-actions">
                    <button className="action-btn edit">
                      <Edit2 size={16} />
                    </button>
                    <button className="action-btn delete">
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default UsersPage;
