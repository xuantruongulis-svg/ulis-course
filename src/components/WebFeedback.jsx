const FEEDBACK_ITEMS = [
    {
        title: "Giao diện dễ dùng",
        score: "4.9/5",
        icon: "fa-solid fa-laptop-code",
        text: "Bố cục rõ ràng, dễ tìm review môn học và dễ theo dõi các thông tin quan trọng như độ khó, hình thức thi và tip học."
    },
    {
        title: "Nội dung hữu ích",
        score: "4.8/5",
        icon: "fa-solid fa-book-open-reader",
        text: "Sinh viên đánh giá cao phần tổng hợp trải nghiệm thực tế, giúp quyết định chọn môn nhanh hơn thay vì phải tự tìm thông tin rải rác."
    },
    {
        title: "Khả năng hỗ trợ đăng ký môn",
        score: "4.9/5",
        icon: "fa-solid fa-compass-drafting",
        text: "Trang web hỗ trợ định hướng tốt cho từng học kỳ, đặc biệt với sinh viên năm nhất hoặc những bạn đang cân đối workload."
    }
];

export default function WebFeedback() {
    return (
        <section className="section web-feedback-section" id="feedback">
            <div className="container">
                <div className="text-center">
                    <span className="section-tag">Đánh giá trang web</span>
                    <h2 className="section-title">Sinh Viên Đánh Giá ULIS Course</h2>
                    <p className="section-subtitle">
                        Những tiêu chí được quan tâm nhất sau khi trải nghiệm website: mức độ dễ dùng, giá trị nội dung và khả năng hỗ trợ chọn môn học phù hợp.
                    </p>
                </div>

                <div className="feedback-overview">
                    <div className="feedback-summary-card">
                        <div className="feedback-summary-top">
                            <span className="feedback-badge">Mức hài lòng tổng thể</span>
                            <div className="feedback-stars">
                                <i className="fa-solid fa-star"></i>
                                <i className="fa-solid fa-star"></i>
                                <i className="fa-solid fa-star"></i>
                                <i className="fa-solid fa-star"></i>
                                <i className="fa-solid fa-star"></i>
                            </div>
                        </div>
                        <div className="feedback-summary-score">4.9/5</div>
                        <p className="feedback-summary-text">
                            Phần lớn phản hồi tập trung vào việc website giúp tiết kiệm thời gian tìm hiểu môn học và đưa ra quyết định đăng ký rõ ràng hơn.
                        </p>
                    </div>

                    <div className="feedback-grid">
                        {FEEDBACK_ITEMS.map((item) => (
                            <article key={item.title} className="feedback-card">
                                <div className="feedback-card-icon">
                                    <i className={item.icon}></i>
                                </div>
                                <div className="feedback-card-score">{item.score}</div>
                                <h3>{item.title}</h3>
                                <p>{item.text}</p>
                            </article>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
