export default function AnotherLoginWay({loginWay, url, anchorText}) {
    return (
        <div className="login-link">
            <p>{loginWay} <a href={url}>{anchorText}</a></p>
        </div>
    )
}