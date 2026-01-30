import React, { useState, useRef } from "react";
import "./Media.css";
import { Image, Upload, Eye, Trash2, Play } from "lucide-react";
import smallIcon from "../../assets/smallIcon.png";
import ImageModal from "../../components/ImageModal/ImageModal";
import VideoModal from "../../components/VideoModal/VideoModal";

const Media = () => {
    const sample = [
        { id: 1, title: 'شعار مكة TV', src: smallIcon, type: 'image' },
        { id: 2, title: 'شعار نسخة صغيرة', src: smallIcon, type: 'image' },
        { id: 3, title: 'صور من جوجل', src: 'https://images.unsplash.com/photo-1549880338-65ddcdfd017b?w=800&q=80', type: 'image' },
        { id: 4, title: 'صورة طبيعية', src: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=800&q=80', type: 'image' },
        { id: 5, title: 'فيديو يوتيوب', youtubeId: 'dQw4w9WgXcQ', type: 'video' },
        { id: 6, title: 'مقطع صوتي', src: 'https://example.com/audio.mp3', type: 'mp3' },
        { id: 7, title: 'بودكاست حلقة 1', src: 'https://example.com/podcast.mp3', type: 'podcast' },
    ];

    const [open, setOpen] = useState(false);
    const [current, setCurrent] = useState(null);
    const [videoOpen, setVideoOpen] = useState(false);
    const [videoUrl, setVideoUrl] = useState(null);
    const [filter, setFilter] = useState('all');
    const [items, setItems] = useState(sample);
    const [showAdd, setShowAdd] = useState(false);
    const urlRef = useRef();
    const typeRef = useRef();
    const fileInputRef = useRef();

    const openImage = (img) => {
        setCurrent(img);
        setOpen(true);
    };

    const openVideo = (it) => {
        if (it.youtubeId) {
            setVideoUrl(`https://www.youtube.com/embed/${it.youtubeId}?autoplay=1&rel=0`);
            setVideoOpen(true);
        } else if (it.src) {
            setCurrent(it);
            setOpen(true);
        }
    };

    const handleFilter = (f) => setFilter(f);

    const handleAddUrl = (e) => {
        e.preventDefault();
        const url = urlRef.current.value.trim();
        const type = typeRef.current.value;
        if (!url) return;
        const id = Date.now();
        if (type === 'video') {
            // if youtube link, try to extract id
            const m = url.match(/[\?&]v=([^&]+)/) || url.match(/youtu\.be\/([^?&]+)/);
            const youtubeId = m ? m[1] : null;
            setItems((s) => [{ id, title: 'فيديو جديد', youtubeId, type: 'video', src: youtubeId ? null : url }, ...s]);
        } else if (type === 'mp3') {
            setItems((s) => [{ id, title: 'مقطع صوتي جديد', src: url, type: 'mp3' }, ...s]);
        } else if (type === 'podcast') {
            setItems((s) => [{ id, title: 'بودكاست جديد', src: url, type: 'podcast' }, ...s]);
        } else {
            setItems((s) => [{ id, title: 'صورة جديدة', src: url, type: 'image' }, ...s]);
        }
        urlRef.current.value = '';
        setShowAdd(false);
    };

    const handleFiles = (e) => {
        const files = Array.from(e.target.files || []);
        const added = files.map((f) => {
            const id = Date.now() + Math.random();
            const url = URL.createObjectURL(f);
            let t = 'image';
            if (f.type.startsWith('image')) t = 'image';
            else if (f.type.startsWith('video')) t = 'video';
            else if (f.type.startsWith('audio')) {
                // Check filename to determine if podcast or mp3
                t = f.name.toLowerCase().includes('podcast') ? 'podcast' : 'mp3';
            }
            return { id, title: f.name, src: url, type: t, file: f };
        });
        setItems((s) => [...added, ...s]);
        fileInputRef.current.value = null;
    };

    return (
        <div className="media-page">
            <div className="media-header">
                <h2>مكتبة الوسائط</h2>
                <div className="media-actions">
                    <button className="media-upload-btn" onClick={() => fileInputRef.current.click()}>
                        <Upload size={16} /> رفع ملفات
                    </button>
                    <input ref={fileInputRef} type="file" accept="image/*,video/*,audio/*,.zip,.pdf" style={{ display: 'none' }} multiple onChange={handleFiles} />

                    <button className="media-upload-btn" onClick={() => setShowAdd((s) => !s)} style={{ marginLeft: 8 }}>
                        <Image size={14} /> إضافة من رابط
                    </button>
                </div>
            </div>

            <div className="media-filters">
                <button className={`media-filter ${filter === 'all' ? 'active' : ''}`} onClick={() => handleFilter('all')}>الكل</button>
                <button className={`media-filter ${filter === 'image' ? 'active' : ''}`} onClick={() => handleFilter('image')}>صور</button>
                <button className={`media-filter ${filter === 'video' ? 'active' : ''}`} onClick={() => handleFilter('video')}>فيديوهات</button>
                <button className={`media-filter ${filter === 'mp3' ? 'active' : ''}`} onClick={() => handleFilter('mp3')}>MP3</button>
                <button className={`media-filter ${filter === 'podcast' ? 'active' : ''}`} onClick={() => handleFilter('podcast')}>بودكاست</button>


            </div>

            {showAdd && (
                <form className="media-add-form" onSubmit={handleAddUrl}>
                    <input ref={urlRef} type="url" placeholder="الصق رابط الصورة أو الفيديو أو الصوت هنا" required />
                    <select ref={typeRef} defaultValue="image">
                        <option value="image">صورة</option>
                        <option value="video">فيديو (يوتيوب أو رابط)</option>
                        <option value="mp3">MP3</option>
                        <option value="podcast">بودكاست</option>
                    </select>
                    <button className="media-upload-btn" type="submit">إضافة</button>
                </form>
            )}

            <div className="media-grid">
                {items.filter(it => filter === 'all' ? true : it.type === filter).map((it) => (
                    <div className="media-item" key={it.id} onClick={() => (it.type === 'video' ? openVideo(it) : openImage(it))}>
                        <div className="media-icon">
                            {it.type === 'image' && <img src={it.src} alt={`ID ${it.id}`} />}
                            {it.type === 'video' && (
                                <>
                                    <img src={it.src ? it.src : `https://img.youtube.com/vi/${it.youtubeId}/hqdefault.jpg`} alt={`ID ${it.id}`} />
                                    <div className="video-play"><Play size={22} /></div>
                                </>
                            )}
                            <div className="media-id">#{it.id}</div>
                        </div>
                        <div className="media-hover">
                            <button className="media-action-btn" onClick={(e) => { e.stopPropagation(); it.type === 'video' ? openVideo(it) : openImage(it); }}>
                                <Eye size={16} />
                            </button>
                            <button className="media-action-btn" onClick={(e) => { e.stopPropagation(); setItems((s) => s.filter(x => x.id !== it.id)); }}>
                                <Trash2 size={16} />
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {open && current && (
                <ImageModal open={open} onClose={() => setOpen(false)} src={current.src} id={current.id} isVideo={current.type === 'video'} />
            )}
        </div>
    );
};

export default Media;
