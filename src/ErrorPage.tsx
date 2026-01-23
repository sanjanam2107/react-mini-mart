function ErrorPage({ error }: { error: string }) {
    return (
        <div className="error-page">
            <h2>Oops! Something went wrong.</h2>
            <p>{error}</p>
            <button className="btn" onClick={() => window.location.reload()}>Retry</button> 
        </div>
        );
}

export default ErrorPage; //or setError(null)