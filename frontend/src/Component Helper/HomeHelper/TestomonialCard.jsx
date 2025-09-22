export default function TestomonialCard({quote, avatar, name, role}) {
    return (
        <div className="testimonial-card">
            <p className="testimonial-quote">
                "{quote}"
            </p>
            <div className="testimonial-author">
                <div className="testimonial-avatar">{avatar}</div>
                <div className="testimonial-author-info">
                    <div className="testimonial-name">{name}</div>
                    <div className="testimonial-role">{role}</div>
                </div>
            </div>
        </div>
    )
}