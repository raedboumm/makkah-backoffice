import React, { useState } from "react";
import "./Videos.css";
import {
    Play,
    Plus,
    Search,
    Filter,
    Eye,
    Edit2,
    Trash2
} from "lucide-react";
import VideoModal from "../../components/VideoModal/VideoModal";

const Videos = () => {
    const [query, setQuery] = useState("");
    const [filterCategory, setFilterCategory] = useState("all");

    const [videos, setVideos] = useState([
        {
            id: 1,
            title: "خطبة الجمعة | الحرم المكي",
            category: "خطب",
            date: "2025-11-10",
            views: 15400,
            youtubeId: 'dQw4w9WgXcQ',
            imageUrl: 'https://i.ytimg.com/vi/dQw4w9WgXcQ/hqdefault.jpg',
        },
        {
            id: 2,
            title: "لقطات مباشرة من الطواف",
            category: "مباشر",
            date: "2025-11-08",
            views: 8200,
            youtubeId: 'M7lc1UVf-VE',
            imageUrl: 'https://i.ytimg.com/vi/M7lc1UVf-VE/hqdefault.jpg',
        },
        {
            id: 3,
            title: "موسم الحج 1446 | تقرير خاص",
            category: "تقارير",
            date: "2025-11-05",
            views: 5400,
            youtubeId: 'hY7m5jjJ9mM',
            imageUrl: 'https://i.ytimg.com/vi/hY7m5jjJ9mM/hqdefault.jpg',
        },
    ]);

    const filtered = videos.filter((v) => {
        const matchQuery =
            v.title.toLowerCase().includes(query.toLowerCase()) ||
            v.category.toLowerCase().includes(query.toLowerCase());

        const matchCategory = filterCategory === "all" ? true : v.category === filterCategory;

        return matchQuery && matchCategory;
    });

    const [open, setOpen] = useState(false);
    const [selectedVideo, setSelectedVideo] = useState(null);
    const [showAddModal, setShowAddModal] = useState(false);

    function NewVideoForm({ onCancel, onSave }) {
        const [title, setTitle] = useState("");
        const [description, setDescription] = useState("");
        const [keywords, setKeywords] = useState("");
        const [category, setCategory] = useState("خطب");
        const [youtubeId, setYoutubeId] = useState("");
        const [imageUrl, setImageUrl] = useState("");

        function submit(e) {
            e.preventDefault();
            if (!title.trim()) return alert('الرجاء إدخال عنوان الفيديو');
            onSave({ title, category, youtubeId, imageUrl });
        }

        return (
            <form className="new-video-form" onSubmit={submit}>
                <label>العنوان<input value={title} onChange={(e) => setTitle(e.target.value)} /></label>
                <label>التصنيف<select value={category} onChange={(e) => setCategory(e.target.value)}><option>خطب</option><option>مباشر</option><option>تقارير</option></select></label>
                <label>keywords<input value={keywords} onChange={(e) => setKeywords(e.target.value)} /></label>
                <label>الوصف<input value={description} onChange={(e) => setDescription(e.target.value)} /></label>
                <label>Youtube ID<input value={youtubeId} onChange={(e) => setYoutubeId(e.target.value)} placeholder="مثال: dQw4w9WgXcQ" /></label>
                <label>رابط الصورة<input value={imageUrl} onChange={(e) => setImageUrl(e.target.value)} placeholder="اختياري" /></label>
                <div className="actions">
                    <button type="button" className="btn btn-cancel" onClick={onCancel}>إلغاء</button>
                    <button type="submit" className="btn btn-save">حفظ</button>
                </div>
            </form>
        );
    }

    return (
        <div className="videos-page">

            {/* HEADER */}
            <div className="videos-header">
                <h2>إدارة الفيديوهات</h2>
                <button className="add-video-btn" onClick={() => setShowAddModal(true)}>
                    <Plus size={16} />
                    إضافة فيديو جديد
                </button>
            </div>

            {/* FILTERS */}
            <div className="videos-filters">

                <div className="search-box">
                    <Search size={18} />
                    <input
                        type="text"
                        placeholder="ابحث عن فيديو..."
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                    />
                </div>

                <div className="filter-box">
                    <Filter size={18} />
                    <select
                        value={filterCategory}
                        onChange={(e) => setFilterCategory(e.target.value)}
                    >
                        <option value="all">جميع التصنيفات</option>
                        <option value="خطب">خطب</option>
                        <option value="مباشر">مباشر</option>
                        <option value="تقارير">تقارير</option>
                    </select>
                </div>

            </div>

            {/* STATS */}
            <div className="videos-stats">
                <div className="stat-card">
                   
                    <div className="stat-card-content">
                        <h3> <Play size={26} />{videos.length}</h3>
                        <span>عدد الفيديوهات</span>
                    </div>
                </div>

                <div className="stat-card">
                  
                    <div className="stat-card-content">
                        <h3>  <Eye size={26} />29,200</h3>
                        <span>إجمالي المشاهدات</span>
                    </div>
                </div>

                <div className="stat-card">
                   
                    <div className="stat-card-content">
                        <h3> <Edit2 size={26} />3</h3>
                        <span>قيد التحرير</span>
                    </div>
                </div>
            </div>

            {/* VIDEOS GRID */}
            <div className="videos-grid">
                {filtered.map((v) => {
                    const thumb = v.imageUrl || (v.youtubeId ? `https://img.youtube.com/vi/${v.youtubeId}/hqdefault.jpg` : null);
                    const embed = v.url || (v.youtubeId ? `https://www.youtube.com/embed/${v.youtubeId}?autoplay=1&rel=0` : null);
                    return (
                        <div className="video-card" key={v.id}>

                            <div className="video-thumbnail" role="button" onClick={() => { setSelectedVideo({ embed, title: v.title }); setOpen(true); }}>
                                {thumb ? <img src={thumb} alt={v.title} /> : <Play size={36} />}
                                <div className="play-overlay"><Play size={28} /></div>
                            </div>

                            <div className="video-info">
                                <h4>{v.title}</h4>
                                <p className="video-category">{v.category}</p>
                                <p className="video-date">{v.date}</p>
                                <p className="video-views">{v.views.toLocaleString()} مشاهدة</p>
                            </div>

                            <div className="video-actions">
                                <button className="action-btn view" onClick={() => { setSelectedVideo({ embed, title: v.title }); setOpen(true); }}>
                                    <Eye size={16} />
                                </button>

                                <button className="action-btn edit">
                                    <Edit2 size={16} />
                                </button>

                                <button className="action-btn delete">
                                    <Trash2 size={16} />
                                </button>
                            </div>

                        </div>
                    );
                })}
            </div>

            {open && selectedVideo && (
                <VideoModal open={open} onClose={() => setOpen(false)} videoUrl={selectedVideo.embed} title={selectedVideo.title} />
            )}

            {showAddModal && (
                <div className="modal-overlay" role="dialog" aria-modal="true">
                    <div className="modal-card">
                        <h3>إضافة فيديو جديد</h3>
                        <NewVideoForm
                            onCancel={() => setShowAddModal(false)}
                            onSave={(payload) => {
                                const id = Math.max(0, ...videos.map((x) => x.id)) + 1;
                                setVideos((s) => [{ id, views: 0, date: new Date().toISOString().slice(0, 10), ...payload }, ...s]);
                                setShowAddModal(false);
                            }}
                        />
                    </div>
                </div>
            )}

            {/* PAGINATION */}
            <div className="pagination">
                <button className="page-btn">السابق</button>
                <span className="page-number">1</span>
                <button className="page-btn">التالي</button>
            </div>

        </div>
    );
};

export default Videos;
