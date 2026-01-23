import './StarRating.css';
function StarRating({rate,count}: {rate: number; count: number}) {
    const fullStars = Math.floor(rate);
    const halfStar = rate - fullStars >= 0.5;
    const emptyStars = 5 - fullStars - (halfStar ? 1 : 0);

    return (
        <div className="star-rating">
            <div className="stars">
                {/*full stars*/}
                {[...Array(fullStars)].map((_, index) => (
                    <span key={`full-${index}`} className="star full">&#9733;</span>
                ))}
                {/*half star*/}
                {halfStar && <span className="star half">&#9733;</span>}
                {/*empty stars*/}
                {[...Array(emptyStars)].map((_, index) => (
                    <span key={`empty-${index}`} className="star empty">&#9734;</span>
                ))}
            </div>
            <span className="rating-text">{rate} ({count} reviews)</span>
        </div>
    )
}
export default StarRating;