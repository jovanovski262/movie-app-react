import { useEffect, useState } from "react";
import MovieCard from "./MovieCard";
const API_BASE_URL = "https://api.themoviedb.org/3/movie/top_rated";
const API_KEY = import.meta.env.VITE_API_TMDB_API_KEY;
const API_OPTIONS = {
  method: "GET",
  headers: {
    accept: "application/json",
    Authorization: `Bearer ${API_KEY}`,
  },
};

interface Props {
  errorMessage: string;
  setErrorMessage: React.Dispatch<React.SetStateAction<string>>;
  onRemoveFromAll: (id: number) => void;
}

const TopMovies = ({ errorMessage, setErrorMessage }: Props) => {
  const [topRatedMovies, setTopRatedMovies] = useState<any[]>([]);

  useEffect(() => {
    (async () => {
      try {
        setErrorMessage("");
        const endpoint = API_BASE_URL;
        const response = await fetch(endpoint, API_OPTIONS);
        if (!response.ok) {
          throw new Error("Failed to fetch movies");
        }
        const data = await response.json();
        console.log(data);
        setTopRatedMovies(data.results || []);
        if (data.response === "False") {
          setErrorMessage(data.error || "Failed to fetch movies");
          setTopRatedMovies([]);
          return;
        }
      } catch (error) {
        console.log(`Error fetching movies: ${error}`);
        setErrorMessage("Error fetching movies. Please try again later.");
      }
    })();
  }, []);

  const removeFromTopRated = (id: number) =>
    setTopRatedMovies((prev) => prev.filter((x) => x?.id !== id));
  return (
    <>
      <section className="movies">
        <h2 className="movies__title">Top Rated Movies</h2>
        {errorMessage ? (
          <p className="text-body-danger fw-bold">{errorMessage}</p>
        ) : (
          <div className="movies__grid">
            {topRatedMovies.slice(0, 4).map((m, i) => (
              <MovieCard
                upcoming={false}
                key={m?.id ?? i}
                movie={m}
                onRemoveFromAll={() => removeFromTopRated(m.id)}
              />
            ))}
          </div>
        )}
      </section>
    </>
  );
};

export default TopMovies;
