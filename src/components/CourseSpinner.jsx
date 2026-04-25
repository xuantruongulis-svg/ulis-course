import { useState, useCallback, useEffect } from 'react';

const COURSES = [
    { id: 0, name: "Triết học Mác-Lê Nin", info: "3 Tín chỉ | Khó", image: "/images/course-1.jpg" },
    { id: 1, name: "Trí tuệ cảm xúc", info: "2 Tín chỉ | Vừa", image: "/images/course-2.jpg" },
    { id: 2, name: "Tư duy sáng tạo và khởi nghiệp", info: "3 Tín chỉ | Dễ", image: "/images/course-3.jpg" },
    { id: 3, name: "Logic học đại cương", info: "3 Tín chỉ | Khó", image: "/images/course-4.jpg" },
    { id: 4, name: "Văn hóa Asean", info: "2 Tín chỉ | Vừa", image: "/images/course-5.jpg" },
    { id: 5, name: "Tâm lý học giáo dục", info: "2 Tín chỉ | Dễ", image: "/images/course-6.jpg" }
];

export default function CourseSpinner() {
    const [centerIndex, setCenterIndex] = useState(0);
    const [isSpinning, setIsSpinning] = useState(false);

    const totalCards = COURSES.length;

    const spin = useCallback(() => {
        if (isSpinning) return;
        setIsSpinning(true);

        let spins = 0;
        const totalSpins = 12 + Math.floor(Math.random() * 8);
        let speed = 80;

        const interval = setInterval(() => {
            setCenterIndex((prev) => (prev + 1) % totalCards);
            spins++;

            if (spins > totalSpins - 5) {
                speed += 80;
            }

            if (spins >= totalSpins) {
                clearInterval(interval);
                setIsSpinning(false);
            }
        }, speed);

        return () => clearInterval(interval);
    }, [isSpinning, totalCards]);

    const getCardStyle = (index) => {
        let offset = index - centerIndex;
        // Wrap around
        if (offset > Math.floor(totalCards / 2)) offset -= totalCards;
        if (offset < -Math.floor(totalCards / 2)) offset += totalCards;

        const absOffset = Math.abs(offset);

        if (absOffset > 3) {
            return { display: 'none' };
        }

        const translateX = offset * 100;
        const scale = 1 - absOffset * 0.15;
        const zIndex = 10 - absOffset;
        const opacity = 1 - absOffset * 0.25;
        const rotateY = offset * -8;

        return {
            transform: `translateX(${translateX}px) scale(${scale}) perspective(800px) rotateY(${rotateY}deg)`,
            zIndex,
            opacity,
            transition: isSpinning ? 'all 0.08s linear' : 'all 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
        };
    };

    const currentCourse = COURSES[centerIndex];

    return (
        <section className="section course-discovery-section" id="reviews">
            <div className="container">
                <div className="text-center">
                    <h2 className="section-title">Quay Môn Học Ngẫu Nhiên</h2>
                    <p className="section-subtitle">Không biết kỳ này nên học gì? Hãy để vận may quyết định! Bấm nút và xem môn học dành cho bạn.</p>
                </div>

                <div className="spinner-wrapper">
                    <div className="spinner-stage">
                        {COURSES.map((course, index) => (
                            <div
                                key={course.id}
                                className={`spin-card ${index === centerIndex ? 'spin-card-active' : ''}`}
                                style={getCardStyle(index)}
                            >
                                <img src={course.image} alt={course.name} className="spin-card-img" />
                                <div className="spin-card-overlay">
                                    <span className="spin-card-name">{course.name}</span>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className={`spin-result ${!isSpinning ? 'visible' : ''}`}>
                        <h3 className="spin-result-name">{currentCourse.name}</h3>
                        <span className="spin-result-price badge">{currentCourse.info}</span>
                    </div>

                    <button
                        className={`btn btn-primary btn-spin ${isSpinning ? 'spinning' : ''}`}
                        onClick={spin}
                        disabled={isSpinning}
                    >
                        <i className={`fa-solid fa-dice ${isSpinning ? 'dice-animate' : ''}`}></i>
                        {isSpinning ? 'Đang quay...' : 'Quay ngẫu nhiên!'}
                    </button>
                </div>
            </div>
        </section>
    );
}
