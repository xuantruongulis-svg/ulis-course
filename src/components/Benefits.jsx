export default function Benefits() {
    return (
        <section className="section benefits-section" id="benefits">
            <div className="container">
                <div className="benefits-wrapper">
                    <div className="benefits-content">
                        <span className="section-tag">Ưu Điểm Vượt Trội</span>
                        <h2 className="section-title">Giải Pháp Toàn Diện Cho Hành Trình Học Tập</h2>
                        <p className="section-subtitle">Dự án mang đến một nền tảng tập trung, giúp thay đổi thói quen tra cứu và lập kế hoạch học tập của sinh viên ULIS.</p>
                        
                        <div className="benefits-list-modern">
                            <div className="benefit-card">
                                <div className="benefit-icon-modern"><i className="fa-solid fa-check"></i></div>
                                <div className="benefit-text">
                                    <h4>Thông Tin Minh Bạch</h4>
                                    <p>Đánh giá khách quan theo các tiêu chí cụ thể: Độ khó, Workload, Kiến thức.</p>
                                </div>
                            </div>
                            <div className="benefit-card">
                                <div className="benefit-icon-modern"><i className="fa-solid fa-users"></i></div>
                                <div className="benefit-text">
                                    <h4>Cộng Đồng Kết Nối</h4>
                                    <p>Nơi sinh viên các khóa chia sẻ kinh nghiệm và hỗ trợ lẫn nhau trong học tập.</p>
                                </div>
                            </div>
                            <div className="benefit-card">
                                <div className="benefit-icon-modern"><i className="fa-solid fa-chart-line"></i></div>
                                <div className="benefit-text">
                                    <h4>Tối Ưu Hóa Kết Quả</h4>
                                    <p>Ra quyết định dựa trên dữ liệu thực tế để lựa chọn môn học phù hợp nhất.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="benefits-image-area">
                        <div className="feature-img-box">
                            <img src="/images/feature.png" alt="Giao diện đánh giá môn học" className="feature-img-new" />
                            <div className="image-accent-box"></div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
