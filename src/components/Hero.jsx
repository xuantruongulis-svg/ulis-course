export default function Hero() {
    return (
        <section className="hero">
            <div className="hero-bg">
                <img src="/images/hero-bg.png" alt="Hero Background" />
            </div>
            <div className="container">
                <div className="hero-content">
                    <span className="slogan">Review Chất - Học Thật Phất</span>
                    <h1>Chủ Động Chọn Lựa <br /><span>Tối Ưu Tương Lai</span></h1>
                    <p className="hero-description">Nền tảng đánh giá và review môn học dành riêng cho sinh viên Đại học Ngoại Ngữ - ĐHQGHN (ULIS). Tìm kiếm thông tin, xem đánh giá chi tiết và đưa ra quyết định học tập thông minh nhất.</p>
                    <div className="hero-cta">
                        <a href="#reviews" className="btn btn-primary">Khám Phá Môn Học</a>
                        <a href="#about" className="btn btn-outline">Tìm Hiểu Thêm</a>
                    </div>
                </div>
                <div className="hero-image">
                    <div className="hero-slider">
                        <div className="slider-track">
                            {/* Danh sách 6 ảnh mẫu (bạn thay đổi đường dẫn ảnh sau nhé) */}
                            {[1, 2, 3, 4, 5, 6, 1, 2, 3, 4, 5, 6].map((num, index) => (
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
