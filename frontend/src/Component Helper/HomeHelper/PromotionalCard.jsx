export default function PromotionalCard({icon, title, description}) {
    return (
        <div className="interactive-feature-card">
            <div className="feature-icon-container">{icon}</div>
            <h3 className="feature-title">{title}</h3>
            <p className="feature-description">
                {description}
            </p>
        </div>
    )
}