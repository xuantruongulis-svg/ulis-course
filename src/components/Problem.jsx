export default function Problem() {
    return (
        <section className="section problem-section" id="about">
            <div className="problem-bg">
                <img src="/images/problem-bg.png" alt="Problem Background" />
            </div>
            <div className="container">
                <div className="text-center">
                    <h2 className="section-title">Tại Sao Cần ULIS Course?</h2>
                    <p className="section-subtitle">Mỗi kỳ đăng ký môn học là một "cuộc chiến" và những khó khăn sau đây chắc hẳn không còn xa lạ với sinh viên ULIS.</p>
                </div>
                <div className="problem-layout">
                    <div className="problem-content">
                        <div className="problem-card">
                            <div className="problem-icon"><i className="fa-solid fa-eye-slash"></i></div>
                            <div>
                                <h3>Thiếu Thông Tin Thực Tế</h3>
                                <p>Đề cương môn học trên website khoa thường mang tính lý thuyết, thiếu chia sẻ chân thực về workload và cách học hiệu quả từ sinh viên khóa trước.</p>
                            </div>
                        </div>
                        <div className="problem-card">
                            <div className="problem-icon"><i className="fa-solid fa-users-slash"></i></div>
                            <div>
                                <h3>Phân Tán Thông Tin</h3>
                                <p>Các bài review thường nằm rải rác trên các group Facebook, trôi bài nhanh và rất khó để tìm lại khi cần thiết.</p>
                            </div>
                        </div>
                        <div className="problem-card">
                            <div className="problem-icon"><i className="fa-solid fa-compass"></i></div>
                            <div>
                                <h3>Khó Ra Quyết Định</h3>
                                <p>Thiếu tiêu chí đánh giá rõ ràng dẫn đến lựa chọn môn học không phù hợp với năng lực cá nhân.</p>
                            </div>
                        </div>
                    </div>
                    <div className="problem-image-container">
                        <img src="/images/problem.png" alt="Khó khăn khi chọn môn học" className="problem-img" />
                    </div>
                </div>
            </div>
        </section>
    );
}
