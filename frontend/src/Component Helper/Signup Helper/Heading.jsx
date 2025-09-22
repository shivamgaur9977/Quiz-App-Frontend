export default function Heading({heading, para}) {
    return (
        <div className="signup-header">
            <h1>{heading}</h1>
            <p>{para}</p>
        </div>
    )
}