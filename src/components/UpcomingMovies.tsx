import { useEffect, useState } from "react";
import MovieCard from "./MovieCard";
const API_BASE_URL = "https://api.themoviedb.org/3/movie/upcoming";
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
const UpcomingMovies = ({ errorMessage, setErrorMessage }: Props) => {
  const [upcomingMovieList, setUpcomingMovieList] = useState<any[]>([]);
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
        setUpcomingMovieList(data.results || []);
        if (data.response === "False") {
          setErrorMessage(data.error || "Failed to fetch movies");
          setUpcomingMovieList([]);
          return;
        }
      } catch (error) {
        console.log(`Error fetching movies: ${error}`);
        setErrorMessage("Error fetching movies. Please try again later.");
      }
    })();
  }, []);

  const removeFromUpcoming = (id: number) =>
    setUpcomingMovieList((prev) => prev.filter((x) => x?.id !== id));
  return (
    <>
      <section className="movies">
        <h2 className="movies__title">Upcoming Movies</h2>
        {errorMessage ? (
          <p className="text-body-danger fw-bold">{errorMessage}</p>
        ) : (
          <div className="movies__grid">
            {upcomingMovieList.slice(0, 4).map((m, i) => (
              <MovieCard
                upcoming={true}
                key={m?.id ?? i}
                movie={m}
                onRemoveFromAll={() => removeFromUpcoming(m.id)}
              />
            ))}
          </div>
        )}
      </section>
    </>
  );
};

export default UpcomingMovies;
