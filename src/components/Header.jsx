export default function Header() {
    return (
        <header>
            <div className="container">
                <nav>
                    <a href="#" className="logo-container">
                        <img src="/images/logo.png" alt="ULIS Course Logo" className="logo-img" />
                        <span className="logo-text">ULIS Course</span>
                    </a>
                    
                    <div style={{ display: 'flex', alignItems: 'center', gap: '30px' }}>
                        <ul className="nav-links">
                            <li><a href="#home">Trang chủ</a></li>
                            <li><a href="#about">Giới thiệu</a></li>
                            <li><a href="#reviews">Review các môn</a></li>
                            <li><a href="#guide">Hướng dẫn học</a></li>
                            <li><a href="#feedback">Đánh giá</a></li>
                            <li><a href="#contact">Liên hệ</a></li>
                        </ul>
                        <div className="nav-actions">
                            <a href="#register" className="btn btn-primary" style={{ padding: '10px 24px', color: 'white', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <span>Tham Gia Ngay</span>
                                <i className="fa-solid fa-arrow-right"></i>
                            </a>
                        </div>
                    </div>
                </nav>
            </div>
        </header>
    );
}
