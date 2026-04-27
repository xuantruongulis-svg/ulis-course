import { useState, useEffect } from "react";

export default function Testimonials() {
    const testimonials = [
        {
            name: "Mai Linh",
            role: "Sinh viên năm 2 - Khoa Sư Phạm Tiếng Anh",
            text: "Trước đây mình rất mù mờ khi đăng ký môn tự chọn. Nhờ có các review chi tiết về workload trên web, kỳ này mình đã sắp xếp thời gian hợp lý hơn hẳn.",
            stars: 5,
            initial: "M"
        },
        {
            name: "Đức Toàn",
            role: "Sinh viên năm 4 - Khoa Ngôn ngữ Anh",
            text: "Giao diện web rất trực quan, dễ tìm kiếm. Mình rất thích phần đánh giá chi tiết theo từng tiêu chí độ khó. Nền tảng này thực sự cần thiết.",
            stars: 4.5,
            initial: "D"
        },
        {
            name: "Hương Giang",
            role: "Sinh viên năm 3 - Khoa NN&VH Nhật Bản",
            text: "Là một người thích chia sẻ, mình thấy đây là nơi tuyệt vời để truyền đạt kinh nghiệm cho các em khóa dưới. Một dự án vô cùng ý nghĩa!",
            stars: 5,
            initial: "H"
        },
        {
            name: "Minh Quân",
            role: "Sinh viên năm 1 - Khoa Sư Phạm Tiếng Trung",
            text: "Web giúp mình tránh được các môn học quá nặng so với kỳ vọng ban đầu. Tiết kiệm được bao nhiêu thời gian và công sức!",
            stars: 5,
            initial: "Q"
        },
        {
            name: "Thanh Trúc",
            role: "Sinh viên năm 3 - Khoa Sư Phạm Tiếng Pháp",
            text: "Các anh chị review cực kỳ có tâm, hướng dẫn cả cách làm tiểu luận sao cho điểm cao. Cảm ơn nhóm phát triển rất nhiều.",
            stars: 5,
            initial: "T"
        },
        {
            name: "Anh Đức",
            role: "Sinh viên năm 2 - Khoa NN&VH Hàn Quốc",
            text: "Hệ thống lọc môn học rất thông minh. Mình tìm được môn tự chọn phù hợp với sở thích chỉ trong vài phút.",
            stars: 5,
            initial: "A"
        }
    ];

    const [currentIndex, setCurrentIndex] = useState(0);
    const pairsCount = Math.ceil(testimonials.length / 2);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % pairsCount);
        }, 2000);
        return () => clearInterval(interval);
    }, [pairsCount]);

    const currentPair = testimonials.slice(currentIndex * 2, currentIndex * 2 + 2);

    return (
        <section className="section testimonials-section-v3" id="testimonials">
            <div className="container">
                <div className="text-center mb-60">
                    <span className="section-tag">Đánh giá thực tế</span>
                    <h2 className="section-title">Sinh Viên Nói Gì Về Chúng Tôi</h2>
                    <p className="section-subtitle">
                        Những phản hồi ngắn gọn từ sinh viên ULIS sau khi trải nghiệm cách tìm môn học, đọc review và lên kế hoạch học tập.
                    </p>
                </div>
                
                <div className="testimonials-split-layout">
                    <div className="testimonials-image-side">
                        <div className="image-wrapper">
                            <img src="/images/testimonials-main.png" alt="Students studying" className="main-testimonial-img" />
                            <div className="image-overlay-accent"></div>
                        </div>
                    </div>
                    
                    <div className="testimonials-content-side">
                        <div className="testimonials-slider-container">
                            <div className="testimonials-pair-wrapper" key={currentIndex}>
                                {currentPair.map((item, index) => (
                                    <div key={index} className="testimonial-card-v3">
                                        <div className="card-top">
                                            <div className="stars-v3">
                                                {[...Array(Math.floor(item.stars))].map((_, i) => (
                                                    <i key={i} className="fa-solid fa-star"></i>
                                                ))}
                                                {item.stars % 1 !== 0 && <i className="fa-solid fa-star-half-stroke"></i>}
                                            </div>
                                            <i className="fa-solid fa-quote-left quote-icon-v3"></i>
                                        </div>
                                        <p className="testimonial-text-v3">{item.text}</p>
                                        <div className="student-info-v3">
                                            <div className="student-avatar-v3">{item.initial}</div>
                                            <div className="student-details-v3">
                                                <h4>{item.name}</h4>
                                                <span>{item.role}</span>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                        
                        <div className="slider-dots">
                            {[...Array(pairsCount)].map((_, i) => (
                                <button 
                                    key={i} 
                                    className={`dot ${i === currentIndex ? 'active' : ''}`}
                                    onClick={() => setCurrentIndex(i)}
                                ></button>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
