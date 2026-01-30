import React from "react";
import "./Comments.css";
import { Trash2, Check } from "lucide-react";

const Comments = () => {
    const comments = [
        {
            id: 1,
            user: "عبدالله المطيري",
            text: "بارك الله فيكم على هذا المحتوى القيم والمفيد",
            status: "قيد المراجعة",
            time: "منذ 5 دقائق",
        },
        {
            id: 2,
            user: "فاطمة الزهراني",
            text: "جزاكم الله خيراً، تغطية ممتازة ومميزة",
            status: "معتمد",
            time: "منذ 15 دقيقة",
        },
        {
            id: 3,
            user: "محمد السعيد",
            text: "ما شاء الله، محتوى رائع ونافع",
            status: "معتمد",
            time: "منذ ساعة",
        },
        {
            id: 4,
            user: "نورة الأحمدي",
            text: "نتمنى المزيد من هذه البرامج القيمة",
            status: "قيد المراجعة",
            time: "منذ ساعتين",
        },
    ];

    return (
        <div className="comments-page">
            <div className="comments-header">
                <h2>إدارة التعليقات</h2>
                <div className="comments-header-actions">
                    <button className="approve-all">الموافقة على الكل</button>
                    <button className="delete-selected">حذف المحددة</button>
                </div>
            </div>

            <div className="comments-tabs">
                <button className="tab active">الكل (247)</button>
                <button className="tab">قيد المراجعة (18)</button>
                <button className="tab">معتمدة (229)</button>
                <button className="tab">محظورة (0)</button>
            </div>

            <div className="comments-list-wrapper">
                {comments.map((c) => (
                    <div className="comment-card" key={c.id}>
                        <div className="comment-avatar">
                            {c.user.charAt(0)}
                        </div>

                        <div className="comment-main">
                            <div className="comment-header-line">
                                <span className="comment-user">{c.user}</span>
                                <span className="comment-time">{c.time}</span>
                                <span
                                    className={
                                        c.status === "معتمد"
                                            ? "comment-status approved"
                                            : "comment-status pending"
                                    }
                                >
                                    {c.status}
                                </span>
                            </div>
                            <p className="comment-text">{c.text}</p>
                        </div>

                        <div className="comment-actions">
                            {c.status === "قيد المراجعة" && (
                                <button className="comment-btn approve" title="موافقة">
                                    <Check size={16} />
                                </button>
                            )}
                            <button className="comment-btn delete" title="حذف">
                                <Trash2 size={16} />
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Comments;
