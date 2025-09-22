export default function LargeCard({icon, title, description}) {
    return (
        <div className="feature-card-for-quiz-details">
            <div className="feature-icon">
                <i className={icon}></i>
            </div>
            <h3 className="feature-title-for-quiz-details">{title}</h3>
            <p className="feature-description-for-quiz-details">{description}.</p>
        </div>
    )
}