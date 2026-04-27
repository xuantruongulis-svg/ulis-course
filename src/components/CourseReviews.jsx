import { useState, useEffect } from 'react';

const REVIEWS = [
    {
        id: 1,
        courseName: "Triết học Mác – Lênin",
        content: "Lý thuyết triết học, khái niệm trừu tượng, hơi khó hiểu với sinh viên năm nhất. Cần tư duy phân tích cao.",
        examFormat: "Chủ yếu học thuộc, thi viết tự luận. Ít bài tập, nặng ôn thi cuối kỳ.",
        lecturerNote: "Tùy giảng viên – một số thầy/cô ra đề bám sát đề cương, nên chú trọng ôn theo đề cương được phát.",
        difficulty: "Khó",
        tags: ["Lý luận chính trị", "Bắt buộc"],
        image: "/images/course-1.jpg",
        rating: 3
    },
    {
        id: 2,
        courseName: "Chủ nghĩa xã hội khoa học",
        content: "Nhẹ hơn Triết, thiên về lý luận xã hội và chính trị. Nội dung dễ liên hệ thực tế hơn.",
        examFormat: "Học thuộc + liên hệ thực tiễn, thi viết tự luận. Dễ hơn Triết nếu học chắc nội dung.",
        lecturerNote: "Dễ thở hơn Triết nếu học chắc nội dung. Một số lớp có điểm cộng nếu phát biểu tích cực.",
        difficulty: "Vừa",
        tags: ["Lý luận chính trị", "Bắt buộc"],
        image: "/images/course-2.jpg",
        rating: 4
    },
    {
        id: 3,
        courseName: "Văn hóa các nước ASEAN",
        content: "Tìm hiểu văn hóa, con người, phong tục tập quán các nước Đông Nam Á. Thú vị và gần gũi.",
        examFormat: "Thuyết trình nhóm + bài tập lớn, thi cuối kỳ nhẹ. Điểm quá trình chiếm tỉ trọng cao.",
        lecturerNote: "Giảng viên thường cởi mở, dễ tính. Chú trọng vào phần thuyết trình để ghi điểm cao.",
        difficulty: "Dễ",
        tags: ["Kiến thức xã hội", "Tự chọn"],
        image: "/images/course-3.jpg",
        rating: 5
    },
    {
        id: 4,
        courseName: "Tìm hiểu châu Âu / châu Á",
        content: "Kiến thức tổng quan về khu vực – lịch sử, văn hóa, xã hội, chính trị. Rộng nhưng không quá sâu.",
        examFormat: "Thuyết trình, tiểu luận hoặc thi viết cuối kỳ. Tùy lớp và giảng viên.",
        lecturerNote: "Phụ thuộc vào từng giảng viên. Nên hỏi rõ hình thức thi ngay đầu học kỳ để chuẩn bị.",
        difficulty: "Vừa",
        tags: ["Kiến thức xã hội", "Tự chọn"],
        image: "/images/course-4.jpg",
        rating: 4
    },
    {
        id: 5,
        courseName: "Tư duy sáng tạo & Khởi nghiệp",
        content: "Phát triển ý tưởng sáng tạo, làm việc nhóm, lập kế hoạch kinh doanh đơn giản. Rất thực tế.",
        examFormat: "Thuyết trình, dự án nhóm, không có thi viết truyền thống. Áp lực thấp, vui.",
        lecturerNote: "Giảng viên trẻ, năng động, chấm điểm dựa trên sự sáng tạo. Cứ mạnh dạn đề xuất ý tưởng!",
        difficulty: "Dễ",
        tags: ["Kỹ năng", "Tự chọn"],
        image: "/images/course-5.jpg",
        rating: 5
    },
    {
        id: 6,
        courseName: "Nhập môn Việt ngữ học",
        content: "Kiến thức cơ bản về ngôn ngữ học tiếng Việt: ngữ âm, từ vựng, ngữ pháp. Cần tư duy phân tích.",
        examFormat: "Lý thuyết + bài tập phân tích ngôn ngữ, thi viết cuối kỳ. Không học thuộc máy móc.",
        lecturerNote: "Cần học hiểu, không học vẹt. Giảng viên đánh giá cao khả năng phân tích và lý giải.",
        difficulty: "Vừa",
        tags: ["Chuyên ngành", "Bắt buộc"],
        image: "/images/course-6.jpg",
        rating: 4
    },
    {
        id: 7,
        courseName: "Biên dịch & Phiên dịch",
        content: "Dịch văn bản (biên dịch) và nghe–dịch trực tiếp (phiên dịch) giữa hai ngôn ngữ. Đòi hỏi phản xạ nhanh.",
        examFormat: "Làm bài dịch viết, kiểm tra dịch trực tiếp, có thể có thuyết trình. Chấm kỹ từng câu.",
        lecturerNote: "Chấm dựa vào độ chính xác, tự nhiên và phản xạ. Phải luyện tập thường xuyên ngoài giờ học.",
        difficulty: "Khó",
        tags: ["Chuyên ngành", "Bắt buộc"],
        image: "/images/course-7.jpg",
        rating: 4
    },
    {
        id: 8,
        courseName: "Du lịch",
        content: "Tìm hiểu về ngành công nghiệp du lịch, các loại hình lữ hành và xu hướng phát triển bền vững.",
        examFormat: "Thuyết trình nhóm + xây dựng tour thực tế. Điểm quá trình rất quan trọng.",
        lecturerNote: "Giảng viên rất vui tính, giàu trải nghiệm. Nên tích cực đặt câu hỏi và tham gia thảo luận.",
        difficulty: "Vừa",
        tags: ["Kiến thức xã hội", "Tự chọn"],
        image: "/images/course-8.png",
        rating: 5
    },
    {
        id: 9,
        courseName: "Kinh tế",
        content: "Các nguyên lý cơ bản về kinh tế học, cung cầu, thị trường và các chỉ số tài chính cơ bản.",
        examFormat: "Lý thuyết + bài tập tính toán, thi viết cuối kỳ. Cần nắm chắc các đồ thị.",
        lecturerNote: "Nội dung hơi khô khan nhưng rất hữu ích. Chú ý ôn tập các dạng bài tập thực hành.",
        difficulty: "Khó",
        tags: ["Kiến thức xã hội", "Bắt buộc"],
        image: "/images/course-9.png",
        rating: 4
    }
];

const CARDS_PER_PAGE = 3;
const totalPages = Math.ceil(REVIEWS.length / CARDS_PER_PAGE);

export default function CourseReviews() {
    const [activePage, setActivePage] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setActivePage((prev) => (prev + 1) % totalPages);
        }, 6000);
        return () => clearInterval(timer);
    }, [totalPages]);

    const startIndex = activePage * CARDS_PER_PAGE;
    const currentCards = REVIEWS.slice(startIndex, startIndex + CARDS_PER_PAGE);

    return (
        <section className="section course-reviews-section" id="reviews">
            <div className="container">
                <div className="text-center">
                    <span className="section-tag">Từ sinh viên ULIS</span>
                    <h2 className="section-title">Review Các Môn Học</h2>
                    <p className="section-subtitle">9 môn được quan tâm nhất – nội dung, hình thức thi và tip học hiệu quả từ anh chị đi trước!</p>
                </div>

                <div className="reviews-carousel">
                    <div className="reviews-slide" key={activePage}>
                        {currentCards.map((review) => (
                            <ReviewCard key={review.id} review={review} />
                        ))}
                    </div>
                </div>

                <div className="carousel-dots">
                    {[...Array(totalPages)].map((_, i) => (
                        <button
                            key={i}
                            className={`carousel-dot ${i === activePage ? 'active' : ''}`}
                            onClick={() => setActivePage(i)}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}

function ReviewCard({ review }) {
    const [isFlipped, setIsFlipped] = useState(false);

    const renderStars = (rating) => [...Array(5)].map((_, i) => (
        <i key={i} className={`fa-star ${i < rating ? 'fa-solid' : 'fa-regular'}`}></i>
    ));

    const difficultyColor = {
        "Dễ": "#22c55e",
        "Vừa": "#f59e0b",
        "Khó": "#ef4444"
    };

    return (
        <div
            className={`flashcard-container ${isFlipped ? 'flipped' : ''}`}
            onClick={() => setIsFlipped(!isFlipped)}
        >
            <div className="flashcard-inner">
                {/* Front */}
                <div className="flashcard-front">
                    <div className="card-image-box">
                        <img src={review.image} alt={review.courseName} className="card-img" />
                        <div className="difficulty-badge" style={{ background: difficultyColor[review.difficulty], color: 'white' }}>
                            {review.difficulty}
                        </div>
                    </div>
                    <div className="card-body">
                        <div className="tag-list">
                            {review.tags.map(tag => <span key={tag} className="tag">{tag}</span>)}
                        </div>
                        <h3 className="course-name">{review.courseName}</h3>
                        <p className="course-content-preview">{review.content}</p>
                        <div className="card-bottom-row">
                            <div className="rating">{renderStars(review.rating)}</div>
                            <div className="flip-hint"><i className="fa-solid fa-rotate"></i> Chi tiết</div>
                        </div>
                    </div>
                </div>

                {/* Back */}
                <div className="flashcard-back">
                    <div className="back-title">
                        <i className="fa-solid fa-book-open"></i>
                        <span>{review.courseName}</span>
                    </div>
                    <div className="back-info-list">
                        <div className="back-info-item">
                            <span className="back-info-label"><i className="fa-solid fa-book-open"></i> Nội dung</span>
                            <p>{review.content}</p>
                        </div>
                        <div className="back-info-item">
                            <span className="back-info-label"><i className="fa-solid fa-file-lines"></i> Hình thức thi</span>
                            <p>{review.examFormat}</p>
                        </div>
                        <div className="back-info-item">
                            <span className="back-info-label"><i className="fa-solid fa-chalkboard-user"></i> Giảng viên & Tips</span>
                            <p>{review.lecturerNote}</p>
                        </div>
                    </div>
                    <div className="back-footer">
                        <div className="stars-row">{renderStars(review.rating)}</div>
                        <p className="back-hint">Chạm để quay lại</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
