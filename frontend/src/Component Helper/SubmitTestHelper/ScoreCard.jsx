export default function ScoreCard({value, label, text, className}) {
    return(
        <div className={className}>
            <div className="metric-display-value">{value}</div>
            <div className="metric-category-label">{label}</div>
            <div className="metric-helper-text">{text}</div>
        </div>
    )
}