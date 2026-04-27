export default function Footer() {
    return (
        <footer className="modern-footer" id="contact">
            <div className="container">
                <div className="footer-top">
                    <div className="footer-brand">
                        <div className="footer-logo">
                            <span className="logo-text">ULIS<span> Course</span></span>
                        </div>
                        <p className="footer-description">
                            Dự án "Website review các môn học dành riêng cho sinh viên ULIS" được xây dựng bởi nhóm 102 với mong muốn mang lại một công cụ hỗ trợ thiết thực cho sinh viên trong quá trình học tập.
                        </p>
                        <div className="social-links">
                            <a href="#" className="social-icon"><i className="fa-brands fa-facebook-f"></i></a>
                            <a href="#" className="social-icon"><i className="fa-brands fa-linkedin-in"></i></a>
                            <a href="#" className="social-icon"><i className="fa-brands fa-tiktok"></i></a>
                            <a href="#" className="social-icon"><i className="fa-solid fa-globe"></i></a>
                        </div>
                    </div>
                    
                    <div className="footer-nav-group">
                        <h4 className="footer-title">Khám Phá</h4>
                        <ul className="footer-menu">
                            <li><a href="#about">Về Dự Án</a></li>
                            <li><a href="#benefits">Lợi Ích</a></li>
                            <li><a href="#testimonials">Đánh Giá</a></li>
                            <li><a href="#about">Tại Sao Chọn Chúng Tôi</a></li>
                        </ul>
                    </div>

                    <div className="footer-nav-group">
                        <h4 className="footer-title">Sinh Viên</h4>
                        <ul className="footer-menu">
                            <li><a href="#">Tìm Kiếm Môn Học</a></li>
                            <li><a href="#">Gửi Bài Review</a></li>
                            <li><a href="#">Tài Liệu Tham Khảo</a></li>
                            <li><a href="#">Cộng Đồng ULIS</a></li>
                        </ul>
                    </div>

                    <div className="footer-contact-info">
                        <h4 className="footer-title">Liên Hệ</h4>
                        <ul className="contact-list">
                            <li>
                                <div className="contact-icon"><i className="fa-solid fa-location-dot"></i></div>
                                <span>Số 2, Phạm Văn Đồng, Cầu Giấy, Hà Nội</span>
                            </li>
                            <li>
                                <div className="contact-icon"><i className="fa-solid fa-envelope"></i></div>
                                <span>minhtam.092006@gmail.com</span>
                            </li>
                            <li>
                                <div className="contact-icon"><i className="fa-solid fa-phone"></i></div>
                                <span>0915 217 858</span>
                            </li>
                            <li>
                                <div className="contact-icon"><i className="fa-solid fa-user"></i></div>
                                <span>Nguyễn Thị Minh Tâm (Leader)</span>
                            </li>
                        </ul>
                    </div>
                </div>
                
                <div className="footer-divider"></div>
                
                <div className="footer-bottom-v2">
                    <p className="copyright">&copy; 2026 ULIS Course - Nhóm 102. Made with <i className="fa-solid fa-heart" style={{color: '#FF7A4D'}}></i> for ULISers.</p>
                    <div className="footer-bottom-links">
                        <a href="#">Chính Sách Bảo Mật</a>
                        <a href="#">Điều Khoản Sử Dụng</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
