interface Props {
  movie: any;
  upcoming: boolean;
  onRemoveFromAll?: () => void;
}
const MovieCard = ({
  movie: { title, vote_average, poster_path, release_date, original_language },
  upcoming,
  onRemoveFromAll,
}: Props) => {
  const imgSrc = poster_path
    ? `https://image.tmdb.org/t/p/w300/${poster_path}`
    : "/no-movie.png";
  const rating =
    typeof vote_average === "number" ? vote_average.toFixed(1) : "N/A";
  const year = release_date ? String(release_date).slice(0, 4) : "—";
  const lang = original_language ? String(original_language).toUpperCase() : "";

  return (
    <>
      <article
        className="mc"
        title="Double-click to remove"
        onDoubleClick={onRemoveFromAll}
        role="button"
        aria-label={`Movie card: ${title ?? "Untitled"}`}
      >
        <div className="mc__posterWrap">
          <img
            className="mc__poster"
            src={imgSrc}
            alt={title ?? "Poster"}
            loading="lazy"
          />
        </div>
        <h3 className="mc__title">{title ?? "Untitled"}</h3>
        {upcoming ? (
          <div className="mc__meta">
            <span className="mc__lang">{lang}</span>
            <span className="mc__dot">•</span>
            <span className="mc__year">{year}</span>
          </div>
        ) : (
          <div className="mc__meta">
            <span className="mc__star" aria-hidden>
              ★
            </span>
            <span className="mc__rating">{rating}</span>
            <span className="mc__dot">•</span>
            <span className="mc__lang">{lang}</span>
            <span className="mc__dot">•</span>
            <span className="mc__year">{year}</span>
          </div>
        )}
      </article>
    </>
  );
};

export default MovieCard;
