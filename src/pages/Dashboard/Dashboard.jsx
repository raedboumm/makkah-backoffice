import React from "react";
import "./Dashboard.css";
import {
    BarChart3,
    Users,
    Video,
    FileText,
    TrendingUp,
    Eye,
    Clock,
    Calendar
} from "lucide-react";
import LineChart from "../../components/Charts/LineChart";
import { Plus, UploadCloud, Play } from 'lucide-react';
import { Link } from 'react-router-dom';

const Dashboard = () => {
    const recentArticles = [
        {
            id: 1,
            title: "افتتاح مشروع توسعة الحرم المكي",
            date: "2025-11-12",
            category: "أخبار الحرم",
            views: 15420,
        },
        {
            id: 2,
            title: "تقرير خاص: موسم العمرة 1447",
            date: "2025-11-10",
            category: "تقارير خاصة",
            views: 8200,
        },
        {
            id: 3,
            title: "مكة المكرمة — استعدادات موسم رمضان",
            date: "2025-11-08",
            category: "أخبار موسمية",
            views: 6200,
        },
        {
            id: 4,
            title: "أخبار الحج والعمرة لهذا الموسم",
            date: "2025-11-05",
            category: "أخبار موسمية",
            views: 5100,
        },
    ];

    const stats = [
        {
            icon: FileText,
            value: "34",
            label: "عدد المقالات",
            color: "#1d4ed8",
        },
        {
            icon: Video,
            value: "12",
            label: "عدد الفيديوهات",
            color: "#b45309",
        },
        {
            icon: Users,
            value: "5",
            label: "المستخدمين",
            color: "#6d28d9",
        },
    ];

    const trafficData = [
        { label: 'إجمالي المشاهدات', value: '29,500', values: [1200, 1400, 1300, 1600, 1500, 1700, 1650], color: '#10B981' },
        { label: 'مشاهدات اليوم', value: '4.2K', values: [300, 420, 380, 460, 520, 480, 500], color: '#2563EB' },
        { label: 'مشاهدات آخر ساعة', value: '1,250', values: [50, 60, 80, 90, 120, 140, 110], color: '#B45309' },
    ];

    const buildPath = (vals, w = 120, h = 36) => {
        const max = Math.max(...vals);
        const min = Math.min(...vals);
        const range = max - min || 1;
        const step = w / (vals.length - 1);
        return vals.map((v, i) => {
            const x = Math.round(i * step);
            const y = Math.round(h - ((v - min) / range) * h);
            return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
        }).join(' ');
    };

    return (
        <div className="dashboard-page">

            {/* TITLE */}
            <h2 className="page-title">لوحة التحكم</h2>

            {/* STATS */}
            {/* QUICK ACTIONS */}


            <div className="stats-grid">
                {stats.map((item, index) => (
                    <div className="stat-card-dash" key={index}>
                        <div
                            className="stat-icon"
                            style={{ background: item.color + "3", color: item.color }}
                        >
                            <item.icon size={26} />
                        </div>

                        <div className="stat-info">
                            <h3>{item.value}</h3>
                            <span>{item.label}</span>
                        </div>
                    </div>
                ))}
            </div>

            {/* TOP ROW */}
            <div className="top-row">

                {/* LAST ARTICLES */}
                <div className="card large-card">
                    <div className="card-header">
                        <h3>آخر المقالات</h3>
                        <Calendar size={18} />
                    </div>

                    <div className="last-list">
                        {recentArticles.slice(0, 3).map((a) => (
                            <div className="last-item" key={a.id}>
                                <div className="last-title">
                                    <FileText size={18} />
                                    <span>{a.title}</span>
                                </div>

                                <div className="last-date">
                                    <Clock size={16} />
                                    {a.date}
                                </div>
                            </div>
                        ))}
                    </div>

                    <Link to="/articles" className="see-more-link">
                        عرض المزيد
                    </Link>
                </div>

                {/* TOP VIDEOS */}
                <div className="card videos-card">
                    <div className="card-header">
                        <h3>الفيديوهات الأكثر مشاهدة</h3>
                        <Eye size={18} />
                    </div>

                    <div className="top-videos-list">
                        {/** sample top videos - could come from API */}
                        {[
                            { id: 1, title: 'خطبة الجمعة | الحرم المكي', views: 15400, thumb: 'https://i.ytimg.com/vi/dQw4w9WgXcQ/hqdefault.jpg' },
                            { id: 2, title: 'لقطات مباشرة من الطواف', views: 8200, thumb: 'https://i.ytimg.com/vi/M7lc1UVf-VE/hqdefault.jpg' },
                            { id: 3, title: 'تقرير موسم الحج', views: 5400, thumb: 'https://i.ytimg.com/vi/hY7m5jjJ9mM/hqdefault.jpg' },
                        ].map(v => (
                            <div className="top-video-item" key={v.id}>
                                <img src={v.thumb} alt={v.title} />
                                <div className="tv-info">
                                    <div className="tv-title">{v.title}</div>
                                    <div className="tv-views">{v.views.toLocaleString()} مشاهدة</div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <Link to="/videos" className="see-more-link">
                        عرض المزيد
                    </Link>
                </div>

                {/* MINI CHART */}


            </div>

            {/* ANALYTICS WIDGET (below top row) */}
            <div className="card analytics-card">
                <div className="analytics-header">
                    <h3>نسبة نمو المشاهدات</h3>
                    <TrendingUp size={20} />
                </div>

                <div className="analytics-number">+12.4%</div>

                <p className="analytics-desc">
                    نمو المشاهدات خلال آخر 7 أيام مقارنة بالأسبوع الماضي.
                </p>

                {/* Interactive line chart */}
                <LineChart
                    labels={["2025-11-06", "2025-11-07", "2025-11-08", "2025-11-09", "2025-11-10", "2025-11-11", "2025-11-12"]}
                    values={[1250, 1600, 1400, 1850, 2100, 1950, 2420]}
                />
            </div>

            {/* TRAFFIC CARD */}
            <div className="card traffic-card">
                <div className="card-header">
                    <h3>إحصائيات المشاهدات</h3>
                    <Eye size={20} />
                </div>

                <div className="traffic-grid">
                    {trafficData.map((t, i) => (
                        <div className="traffic-box" key={i} style={{ borderColor: t.color + '22' }}>
                            <div className="tb-top">
                                <div className="tb-value">{t.value}</div>
                                <div className="tb-label">{t.label}</div>
                            </div>

                            <div className="tb-spark">
                                <svg width="120" height="36" viewBox="0 0 120 36" preserveAspectRatio="none" aria-hidden>
                                    <path d={buildPath(t.values)} fill="none" stroke={t.color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            </div>

                            <div className="tb-hover">
                                <div className="tb-change">+{Math.round((t.values[t.values.length - 1] - t.values[0]) / t.values[0] * 100)}%</div>
                                <div className="tb-more">تفاصيل</div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            <h2>إجراءات سريعة

            </h2>
            <div className="quick-actions">
                <div className="qa-grid">
                    <button className="qa-card qa-blue">
                        <div className="qa-icon"><Video size={22} /></div>
                        <div className="qa-label">فيديو جديد</div>
                    </button>

                    <button className="qa-card qa-green">
                        <div className="qa-icon"><Plus size={22} /></div>
                        <div className="qa-label">مقال جديد</div>
                    </button>

                    <button className="qa-card qa-yellow">
                        <div className="qa-icon"><UploadCloud size={22} /></div>
                        <div className="qa-label">رفع وسائط</div>
                    </button>

                    <button className="qa-card qa-purple">
                        <div className="qa-icon"><Play size={22} /></div>
                        <div className="qa-label">بث مباشر</div>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
