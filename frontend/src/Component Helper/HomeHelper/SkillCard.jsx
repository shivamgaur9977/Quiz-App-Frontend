export default function SkillCard({title, skills}) {
    return (
        <div className="tech-category-card">
            <h3 className="tech-category-title">{title}</h3>
            <div className="tech-skills-list">
                {skills.map((skill, idx) => {
                    return (<span className="tech-skill-tag" key={idx}>{skill}</span>)
                })}
            </div>
        </div>
    )
}