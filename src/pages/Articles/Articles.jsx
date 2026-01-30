import React, { useState, useEffect } from "react";
import "./Articles.css";
import {
    FileText,
    Plus,
    Edit2,
    Trash2,
    Eye,
    Filter,
    Search,
} from "lucide-react";

const Articles = () => {
    const [query, setQuery] = useState("");
    const [categoryFilter, setCategoryFilter] = useState("all");
    const [showNewModal, setShowNewModal] = useState(false);
    const [editingArticle, setEditingArticle] = useState(null);
    const [viewArticle, setViewArticle] = useState(null);

    const [articles, setArticles] = useState([
        {
            id: 1,
            title: "افتتاح مشروع توسعة الحرم المكي",
            category: "أخبار الحرم",
            date: "2025-11-12",
            views: 15420,
        },
        {
            id: 2,
            title: "تقرير خاص: موسم العمرة 1447",
            category: "تقارير خاصة",
            date: "2025-11-10",
            views: 8200,
        },
        {
            id: 3,
            title: "مكة المكرمة — استعدادات موسم رمضان",
            category: "أخبار موسمية",
            date: "2025-11-08",
            views: 6200,
        },
        {
            id: 4,
            title: "أخبار الحج والعمرة لهذا الموسم",
            category: "أخبار موسمية",
            date: "2025-11-05",
            views: 5100,
        },
    ]);

    const filtered = articles.filter((a) => {
        const matchesSearch =
            a.title.toLowerCase().includes(query.toLowerCase()) ||
            a.category.toLowerCase().includes(query.toLowerCase());

        const matchesCategory =
            categoryFilter === "all" ? true : a.category === categoryFilter;

        return matchesSearch && matchesCategory;
    });

    function openNew() {
        setEditingArticle(null);
        setShowNewModal(true);
    }

    function closeNew() {
        setShowNewModal(false);
        setEditingArticle(null);
    }

    function saveNewArticle(payload) {
        const id = Math.max(0, ...articles.map((x) => x.id)) + 1;
        const date = new Date().toISOString().slice(0, 10);
        const newArticle = { id, date, views: 0, ...payload };
        setArticles((s) => [newArticle, ...s]);
        setShowNewModal(false);
    }

    function updateArticle(id, payload) {
        setArticles((s) => s.map((it) => (it.id === id ? { ...it, ...payload } : it)));
        setEditingArticle(null);
        setShowNewModal(false);
    }

    function deleteArticle(id) {
        if (!window.confirm("هل أنت متأكد من حذف هذا المقال؟")) return;
        setArticles((s) => s.filter((it) => it.id !== id));
    }

    function openEdit(article) {
        setEditingArticle(article);
        setShowNewModal(true);
    }

    function NewArticleForm({ onCancel, onSave, initial }) {
        const [title, setTitle] = useState(() => (initial && initial.title) || "");
        const [excerpt, setExcerpt] = useState(() => (initial && initial.excerpt) || "");
        const [body, setBody] = useState(() => (initial && initial.body) || "");
        const [author, setAuthor] = useState(() => (initial && initial.author) || "");
        const [image, setImage] = useState(() => (initial && initial.image) || "");
        const [category, setCategory] = useState(() => (initial && initial.category) || "أخبار الحرم");
        const [imageFileObjectUrl, setImageFileObjectUrl] = useState(null);

        function submit(e) {
            e.preventDefault();
            if (!title.trim()) return alert("الرجاء إدخال عنوان المقال");
            onSave({ title, excerpt, body, author, image, category });
        }

        function handleFile(e) {
            const f = e.target.files && e.target.files[0];
            if (!f) return;
            const url = URL.createObjectURL(f);
            setImage(url);
            // keep track to revoke later
            setImageFileObjectUrl(url);
        }

        useEffect(() => {
            return () => {
                if (imageFileObjectUrl) {
                    URL.revokeObjectURL(imageFileObjectUrl);
                }
            };
        }, [imageFileObjectUrl]);

        return (
            <form className="new-article-form" onSubmit={submit}>
                <label>العنوان
                    <input value={title} onChange={(e) => setTitle(e.target.value)} />
                </label>

                <label>مقتطف
                    <input value={excerpt} onChange={(e) => setExcerpt(e.target.value)} />
                </label>

                <label>المحتوى
                    <textarea value={body} onChange={(e) => setBody(e.target.value)} rows={6} />
                </label>

                <label>المؤلف
                    <input value={author} onChange={(e) => setAuthor(e.target.value)} />
                </label>

                <label>رابط الصورة
                    <input value={image} onChange={(e) => setImage(e.target.value)} placeholder="يمكنك لصق رابط صورة أو رفع ملف" />
                </label>

                <label>رفع صورة
                    <input type="file" accept="image/*" onChange={handleFile} />
                </label>

                {image ? (
                    <div className="image-preview">
                        <img src={image} alt={title || "preview"} />
                    </div>
                ) : null}

                <label>التصنيف
                    <select value={category} onChange={(e) => setCategory(e.target.value)}>
                        <option>أخبار الحرم</option>
                        <option>تقارير خاصة</option>
                        <option>أخبار موسمية</option>
                    </select>
                </label>

                <div className="modal-actions">
                    <button type="button" className="btn btn-cancel" onClick={onCancel}>إلغاء</button>
                    <button type="submit" className="btn btn-save">حفظ وإنشاء</button>
                </div>
            </form>
        );
    }

    return (
        <div className="articles-page">

            {/* ---------- HEADER ---------- */}
            <div className="articles-header">
                <h2>إدارة المقالات</h2>
                <button className="add-btn" onClick={openNew} aria-haspopup="dialog">
                    <Plus size={16} />
                    إضافة مقال جديد
                </button>
            </div>

            {/* ---------- FILTERS ---------- */}
            <div className="articles-filters">

                <div className="search-box">
                    <Search size={18} />
                    <input
                        type="text"
                        placeholder="ابحث عن مقال..."
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                    />
                </div>

                <div className="filter-box">
                    <Filter size={18} />
                    <select
                        value={categoryFilter}
                        onChange={(e) => setCategoryFilter(e.target.value)}
                    >
                        <option value="all">كل التصنيفات</option>
                        <option value="أخبار الحرم">أخبار الحرم</option>
                        <option value="تقارير خاصة">تقارير خاصة</option>
                        <option value="أخبار موسمية">أخبار موسمية</option>
                    </select>
                </div>

            </div>

            {/* ---------- STATS WIDGETS ---------- */}
            <div className="articles-stats">
                <div className="stat-card">

                    <div className="stat-card-content">
                        <h3><FileText size={26} />{articles.length}</h3>
                        <span>إجمالي المقالات</span>
                    </div>
                </div>

                <div className="stat-card">

                    <div className="stat-card-content">
                        <h3> <Eye size={26} />29,500</h3>
                        <span>إجمالي المشاهدات</span>
                    </div>
                </div>

                <div className="stat-card">

                    <div className="stat-card-content">
                        <h3> <Edit2 size={26} />5</h3>
                        <span>قيد المراجعة</span>
                    </div>
                </div>
            </div>

            {/* ---------- TABLE ---------- */}
            <div className="articles-table">
                <table>
                    <thead>
                        <tr>
                            <th>العنوان</th>
                            <th>التصنيف</th>
                            <th>التاريخ</th>
                            <th>المشاهدات</th>
                            <th>التحكم</th>
                        </tr>
                    </thead>

                    <tbody>
                        {filtered.map((a) => (
                            <tr key={a.id}>
                                <td data-label="العنوان">
                                    <div className="article-title">
                                        <FileText size={18} />
                                        {a.title}
                                    </div>
                                </td>

                                <td data-label="التصنيف">{a.category}</td>
                                <td data-label="التاريخ">{a.date}</td>
                                <td data-label="المشاهدات">{a.views.toLocaleString()}</td>

                                <td data-label="التحكم">
                                    <div className="actions">
                                        <button className="action-btn view" onClick={() => setViewArticle(a)} title="عرض">
                                            <Eye size={16} />
                                        </button>
                                        <button
                                            className="action-btn edit"
                                            onClick={() => openEdit(a)}
                                            title="تعديل"
                                        >
                                            <Edit2 size={16} />
                                        </button>
                                        <button
                                            className="action-btn delete"
                                            onClick={() => deleteArticle(a.id)}
                                            title="حذف"
                                        >
                                            <Trash2 size={16} />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* ---------- PAGINATION ---------- */}
            <div className="pagination">
                <button className="page-btn">السابق</button>
                <span className="page-number">1</span>
                <button className="page-btn">التالي</button>
            </div>

            {showNewModal && (
                <div className="modal-overlay" role="dialog" aria-modal="true">
                    <div className="modal-card">
                        <h3>{editingArticle ? "تعديل مقال" : "إنشاء مقال جديد"}</h3>
                        <NewArticleForm
                            key={editingArticle ? `edit-${editingArticle.id}` : "new-article"}
                            onCancel={closeNew}
                            onSave={(payload) =>
                                editingArticle ? updateArticle(editingArticle.id, payload) : saveNewArticle(payload)
                            }
                            initial={editingArticle}
                        />
                    </div>
                </div>
            )}

            {viewArticle && (
                <div className="modal-overlay" role="dialog" aria-modal="true">
                    <div className="modal-card">
                        <h3>عرض المقال</h3>
                        <div className="view-article">
                            {viewArticle.image ? <img src={viewArticle.image} alt={viewArticle.title} style={{ maxWidth: 420, marginBottom: 12 }} /> : null}
                            <h4>{viewArticle.title}</h4>
                            <p style={{ color: 'var(--muted)', marginBottom: 8 }}>{viewArticle.category} — {viewArticle.date}</p>
                            <p>{viewArticle.excerpt}</p>
                            <div style={{ marginTop: 12, textAlign: 'left' }}>
                                <button className="btn btn-cancel" onClick={() => setViewArticle(null)}>إغلاق</button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Articles;
