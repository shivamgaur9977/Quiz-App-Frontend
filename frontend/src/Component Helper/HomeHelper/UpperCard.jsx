export default function UpperCard({number, label}) {
    return (
        <div className="hero-stat-item">
            <span className="hero-stat-number">{number}</span>
            <span className="hero-stat-label">{label}</span>
        </div>
    )
}