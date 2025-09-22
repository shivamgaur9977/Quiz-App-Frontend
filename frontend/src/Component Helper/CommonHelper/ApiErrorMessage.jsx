export default function ApiErrorMessage({apiError}) {
    return (
        <div className="alert alert-danger" role="alert">
            {apiError}
        </div>
    )
}