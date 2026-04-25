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
                            <li><a href="#about">Về Dự Án</a></li>
                            <li><a href="#benefits">Lợi Ích</a></li>
                            <li><a href="#reviews">Khám Phá</a></li>
                        </ul>
                        <div className="nav-actions">
                            <a href="#register" className="btn btn-primary" style={{ padding: '10px 24px', color: 'white' }}>Tham Gia Ngay</a>
                        </div>
                    </div>
                </nav>
            </div>
        </header>
    );
}
