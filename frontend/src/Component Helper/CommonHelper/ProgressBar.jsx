import "../../CSS/ProgressBar.css";

export default function ProgressBar({ loading }) {
    return (
        <div className={`topbar ${loading ? "visible" : ""}`} aria-hidden={!loading}>
            <div className="bar" />
        </div>
    )
}