import { useState } from 'react';

const GUIDE_GROUPS = [
    {
        id: "politics",
        title: "Nhóm Lý luận chính trị",
        courses: "Triết học Mác-Lênin, Kinh tế chính trị, Chủ nghĩa xã hội khoa học...",
        icon: "fa-solid fa-scale-balanced",
        howToStudy: "Tập trung vào việc hiểu bản chất các khái niệm thay vì học thuộc lòng. Liên hệ thực tế với các sự kiện lịch sử và đời sống xã hội.",
        tips: [
            "Ghi chú lại các từ khóa quan trọng (Keywords) trong mỗi chương.",
            "Luyện tập vẽ sơ đồ tư duy (Mindmap) để kết nối các học thuyết.",
            "Tham khảo các bài phân tích thực tế để làm phong phú bài tiểu luận.",
            "Ôn tập theo đề cương và thảo luận nhóm thường xuyên."
        ]
    },
    {
        id: "social",
        title: "Nhóm Kiến thức xã hội",
        courses: "Văn hóa ASEAN, Văn hóa châu Âu, Cơ sở văn hóa Việt Nam...",
        icon: "fa-solid fa-earth-asia",
        howToStudy: "Học qua hình ảnh, phim ảnh và các câu chuyện văn hóa. Trải nghiệm thực tế (nếu có thể) sẽ giúp nhớ lâu hơn.",
        tips: [
            "Sử dụng kỹ thuật so sánh giữa các nền văn hóa để tìm ra nét tương đồng và khác biệt.",
            "Xem các video documentary về quốc gia/khu vực đang học.",
            "Thuyết trình nhóm là cơ hội tốt để đào sâu kiến thức.",
            "Chú trọng vào các mốc thời gian và sự kiện văn hóa tiêu biểu."
        ]
    },
    {
        id: "skills",
        title: "Nhóm Kỹ năng",
        courses: "Tư duy sáng tạo, Khởi nghiệp, Kỹ năng giao tiếp...",
        icon: "fa-solid fa-lightbulb",
        howToStudy: "Học đi đôi với hành. Tham gia tích cực vào các hoạt động trên lớp và bài tập dự án.",
        tips: [
            "Đừng ngại đưa ra những ý tưởng 'điên rồ' trong môn Tư duy sáng tạo.",
            "Xây dựng kế hoạch kinh doanh chi tiết và thực tế cho môn Khởi nghiệp.",
            "Chủ động tương tác với giảng viên để nhận feedback.",
            "Luyện tập kỹ năng làm việc nhóm và giải quyết xung đột."
        ]
    },
    {
        id: "major",
        title: "Nhóm Chuyên ngành",
        courses: "Việt ngữ học, Biên – Phiên dịch, Lý luận ngôn ngữ...",
        icon: "fa-solid fa-language",
        howToStudy: "Rèn luyện đều đặn hàng ngày. Đối với dịch thuật, cần tích lũy vốn từ vựng và hiểu biết sâu về ngữ pháp cả hai ngôn ngữ.",
        tips: [
            "Đọc báo và xem tin tức song ngữ thường xuyên.",
            "Luyện dịch các đoạn văn ngắn từ đơn giản đến phức tạp.",
            "Sử dụng các công cụ hỗ trợ dịch thuật nhưng đừng quá phụ thuộc.",
            "Tham gia các câu lạc bộ dịch thuật để học hỏi từ anh chị đi trước."
        ]
    }
];

export default function StudyGuide() {
    const [activeGroup, setActiveGroup] = useState(GUIDE_GROUPS[0]);

    return (
        <section className="section study-guide-section" id="guide">
            <div className="container">
                <div className="text-center mb-60">
                    <span className="section-tag">Cẩm nang học tập</span>
                    <h2 className="section-title">Hướng Dẫn Học & Tips Đạt Điểm Cao</h2>
                    <p className="section-subtitle">Tổng hợp kinh nghiệm từ các "chiến thần" điểm cao giúp bạn chinh phục mọi môn học tại ULIS.</p>
                </div>

                <div className="guide-layout">
                    {/* Sidebar Tabs */}
                    <div className="guide-tabs">
                        {GUIDE_GROUPS.map((group) => (
                            <button
                                key={group.id}
                                className={`guide-tab-btn ${activeGroup.id === group.id ? 'active' : ''}`}
                                onClick={() => setActiveGroup(group)}
                            >
                                <i className={group.icon}></i>
                                <span>{group.title}</span>
                            </button>
                        ))}
                    </div>

                    {/* Content Area */}
                    <div className="guide-content-box">
                        <div className="guide-header">
                            <div className="guide-icon-large">
                                <i className={activeGroup.icon}></i>
                            </div>
                            <div className="guide-title-area">
                                <h3>{activeGroup.title}</h3>
                                <p className="course-list">{activeGroup.courses}</p>
                            </div>
                        </div>

                        <div className="guide-body">
                            <div className="guide-item">
                                <h4><i className="fa-solid fa-book-open"></i> Cách học hiệu quả</h4>
                                <p>{activeGroup.howToStudy}</p>
                            </div>

                            <div className="guide-item">
                                <h4><i className="fa-solid fa-star"></i> Tips đạt điểm A+</h4>
                                <ul className="tips-list">
                                    {activeGroup.tips.map((tip, index) => (
                                        <li key={index}><i className="fa-solid fa-check"></i> {tip}</li>
                                    ))}
                                </ul>
                            </div>
                        </div>

                        <div className="guide-footer">
                            <div className="guide-note">
                                <i className="fa-solid fa-circle-info"></i>
                                <span>Mỗi giảng viên sẽ có yêu cầu khác nhau, hãy luôn chú ý lắng nghe trên lớp!</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
