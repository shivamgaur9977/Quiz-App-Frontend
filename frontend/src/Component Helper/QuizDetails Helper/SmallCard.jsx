export default function SmallCard({statNumber, statLabel}) {
    return (
        <div className="stat-item">
            <span className="stat-number">{statNumber}</span>
            <span className="stat-label">{statLabel}</span>
        </div>
    )
}