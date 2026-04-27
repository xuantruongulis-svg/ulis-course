export default function Hero() {
    return (
        <section className="hero" id="home">
            <div className="hero-bg">
                <img src="/images/hero-bg.png" alt="Hero Background" />
            </div>
            <div className="container">
                <div className="hero-content">
                    <h1>ULIS COURSE<br /><span>Review thật, đi đúng hướng</span></h1>
                    <p className="hero-description">Trang web giúp sinh viên ULIS dễ dàng định hướng, lựa chọn môn học phù hợp với năng lực và mục tiêu cá nhân, đồng thời hiểu rõ hơn về nội dung, mức độ và cách học hiệu quả của từng môn, từ đó xây dựng lộ trình học tập chủ động và phù hợp hơn tại ULIS.</p>
                    <div className="hero-cta">
                        <a href="#reviews" className="btn btn-primary">Khám Phá Môn Học</a>
                        <a href="#about" className="btn btn-outline">Tìm Hiểu Thêm</a>
                    </div>
                </div>
                <div className="hero-image">
                    <div className="hero-slider">
                        <div className="slider-track">
                            {/* Danh sách 6 ảnh mẫu (bạn thay đổi đường dẫn ảnh sau nhé) */}
                            {[1, 2, 3, 4, 4, 6, 1, 2, 3, 4, 5, 6].map((num, index) => (
                                <div key={index} className="slider-item">
                                    <img src={`/images/hero-${num}.png`} alt={`Slide ${num}`} />
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
