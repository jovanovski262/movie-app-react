import { useEffect, useRef } from "react";
import MovieCard from "./MovieCard";
import Spinner from "./Spinner";

interface Props {
  errorMessage: string;
  movieList: any[];
  isLoading: boolean;
  onRemoveFromAll: (id: number) => void;
  page: number;
  totalPages: number;
  nextPage: () => void;
  prevPage: () => void;
  loadMore: () => void;
}

const Movies = ({
  errorMessage,
  movieList,
  isLoading,
  onRemoveFromAll,
  page,
  totalPages,
  loadMore,
}: Props) => {
  const sentinelRef = useRef<HTMLDivElement | null>(null);
  const hasMore = page < totalPages;

  useEffect(() => {
    const el = sentinelRef.current;
    if (!el) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && hasMore && !isLoading) {
          loadMore(); // request next page
        }
      },
      { root: null, rootMargin: "600px 0px 600px 0px", threshold: 0 }
    );

    io.observe(el);
    return () => io.disconnect();
  }, [hasMore, isLoading, loadMore, page, totalPages]);

  return (
    <section className="movies">
      <h2 className="movies__title">All Movies</h2>

      {isLoading && page === 1 ? (
        <div className="movies__loading">
          <Spinner />
        </div>
      ) : errorMessage ? (
        <p className="text-body-danger fw-bold">{errorMessage}</p>
      ) : (
        <>
          <div className="movies__grid">
            {movieList.map((m) => (
              <MovieCard
                upcoming={false}
                key={m.id}
                movie={m}
                onRemoveFromAll={() => onRemoveFromAll(m.id)}
              />
            ))}
          </div>

          <div ref={sentinelRef} className="infinite-sentinel" />

          {isLoading && page > 1 && (
            <div className="movies__loading">
              <Spinner />
            </div>
          )}

          {!hasMore && movieList.length > 0 && (
            <p className="movies__end">You have reached the end.</p>
          )}
        </>
      )}
    </section>
  );
};

export default Movies;
