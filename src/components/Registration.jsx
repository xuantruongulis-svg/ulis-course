export default function Registration() {
    return (
        <section className="section registration-section" id="register">
            <div className="container">
                <div className="registration-wrapper">
                    {/* Left side: Image */}
                    <div className="registration-image">
                        <img src="/images/registration.png" alt="Đồng Hành Cùng Dự Án" className="reg-img" />
                        <div className="image-placeholder">
                            <span>Khu vực chèn ảnh</span>
                        </div>
                    </div>

                    {/* Right side: Content & Form */}
                    <div className="registration-content">
                        <div className="text-left">
                            <h2 className="section-title" style={{ fontSize: '2rem', marginBottom: '10px' }}>Đồng Hành Cùng Dự Án</h2>
                            <p className="section-subtitle" style={{ marginLeft: 0, marginBottom: '15px', fontSize: '1rem' }}>
                                Đăng ký ngay để trở thành những người đầu tiên trải nghiệm website hoặc tham gia đóng góp review để xây dựng cộng đồng vững mạnh.
                            </p>
                        </div>

                        <div className="form-container" style={{ margin: 0, maxWidth: '100%' }}>
                            <form onSubmit={(e) => { e.preventDefault(); alert('Cảm ơn bạn đã đăng ký! Chúng tôi sẽ liên hệ sớm.'); }}>
                                <div className="form-group">
                                    <label htmlFor="fullname">Họ và Tên</label>
                                    <input type="text" id="fullname" className="form-control" placeholder="Nhập họ và tên của bạn" required />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="student-id">Mã Sinh Viên (Tùy chọn)</label>
                                    <input type="text" id="student-id" className="form-control" placeholder="VD: 2004xxxx" />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="email">Địa chỉ Email</label>
                                    <input type="email" id="email" className="form-control" placeholder="email@vnu.edu.vn" required />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="role">Bạn muốn tham gia với vai trò gì?</label>
                                    <select id="role" className="form-control" required>
                                        <option value="">-- Chọn vai trò --</option>
                                        <option value="user">Người sử dụng (Đọc review)</option>
                                        <option value="reviewer">Người đóng góp (Viết review môn học)</option>
                                        <option value="collaborator">Cộng tác viên dự án</option>
                                    </select>
                                </div>

                                <div className="form-group">
                                    <label htmlFor="message">Lời nhắn (Tùy chọn)</label>
                                    <textarea id="message" className="form-control" placeholder="Chia sẻ thêm về mong muốn của bạn..."></textarea>
                                </div>

                                <button type="submit" className="btn btn-primary btn-submit">Gửi Đăng Ký</button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
