import { useEffect, useState } from "react";
import "./App.css";
import Header from "./components/Header";

const API_BASE_URL = "https://api.themoviedb.org/3";
const API_KEY = import.meta.env.VITE_API_TMDB_API_KEY;
const API_OPTIONS = {
  method: "GET",
  headers: {
    accept: "application/json",
    Authorization: `Bearer ${API_KEY}`,
  },
};
function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [movieList, setMovieList] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const fetchData = async (query = "", pageNum = 1) => {
    setIsLoading(true);
    setErrorMessage("");

    try {
      const endpoint = query
        ? `${API_BASE_URL}/search/movie?query=${encodeURIComponent(
            query
          )}&page=${pageNum}&include_adult=false`
        : `${API_BASE_URL}/discover/movie?sort_by=popularity.desc&page=${pageNum}`;
      const response = await fetch(endpoint, API_OPTIONS);

      if (!response.ok) {
        throw new Error("Failed to fetch movies");
      }
      const data = await response.json();
      console.log(data);

      const results = Array.isArray(data.results) ? data.results : [];

      setTotalPages(Math.min(500, data.total_pages || 1));
      setMovieList((prev) => (pageNum === 1 ? results : [...prev, ...results]));

      if (data.response === "False") {
        setErrorMessage(data.error || "Failed to fetch movies");
        setMovieList([]);
        return;
      }
    } catch (error) {
      console.log(`Error fetching movies: ${error}`);
      setErrorMessage("Error fetching movies. Please try again later.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    setPage(1);
    setMovieList([]);
  }, [searchTerm]);

  useEffect(() => {
    fetchData(searchTerm, page);
  }, [searchTerm, page]);

  const onRemoveFromAll = (id: number) =>
    setMovieList((prev) => prev.filter((m) => m?.id !== id));

  const nextPage = () => setPage((p) => Math.min(totalPages, p + 1));
  const prevPage = () => setPage((p) => Math.max(1, p - 1));
  const loadMore = nextPage;

  return (
    <>
      <main className="page">
        <Header
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          movieList={movieList}
          errorMessage={errorMessage}
          isLoading={isLoading}
          setErrorMessage={setErrorMessage}
          onRemoveFromAll={onRemoveFromAll}
          page={page}
          totalPages={totalPages}
          nextPage={nextPage}
          prevPage={prevPage}
          loadMore={nextPage}
        />
      </main>
    </>
  );
}

export default App;
