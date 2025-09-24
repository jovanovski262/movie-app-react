import Search from "./Search";
import Movies from "./Movies";
import TopMovies from "./TopMovies";
import UpcomingMovies from "./UpcomingMovies";

interface Props {
  searchTerm: string;
  setSearchTerm: React.Dispatch<React.SetStateAction<string>>;
  errorMessage: string;
  setErrorMessage: React.Dispatch<React.SetStateAction<string>>;
  movieList: any[];
  isLoading: boolean;
  onRemoveFromAll: (id: number) => void;
  page: number;
  totalPages: number;
  nextPage: () => void;
  prevPage: () => void;
  loadMore: () => void;
}
function Header({
  searchTerm,
  setSearchTerm,
  errorMessage,
  movieList,
  isLoading,
  setErrorMessage,
  onRemoveFromAll,
  page,
  totalPages,
  nextPage,
  prevPage,
  loadMore,
}: Props) {
  const isSearching = searchTerm.trim().length > 0;

  return (
    <>
      <section className="hero">
        <div className="hero__content">
          <div className="hero__cards">
            <img className="hero__poster left" src="/poster1.jpg" alt="" />
            <img className="hero__poster center" src="/poster2.jpg" alt="" />
            <img className="hero__poster right" src="/poster3.jpg" alt="" />
          </div>
          <h1 className="title">
            Find <span className="highlight">Movies</span> You’ll Enjoy
            <br />
            Without the Hassle
          </h1>
          <Search searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
          {!isSearching && (
            <>
              <UpcomingMovies
                errorMessage={errorMessage}
                setErrorMessage={setErrorMessage}
                onRemoveFromAll={onRemoveFromAll}
              />
              <TopMovies
                errorMessage={errorMessage}
                setErrorMessage={setErrorMessage}
                onRemoveFromAll={onRemoveFromAll}
              />
            </>
          )}

          <Movies
            movieList={movieList}
            errorMessage={errorMessage}
            isLoading={isLoading}
            onRemoveFromAll={onRemoveFromAll}
            page={page}
            totalPages={totalPages}
            nextPage={nextPage}
            prevPage={prevPage}
            loadMore={nextPage}
          />
        </div>
      </section>
    </>
  );
}
export default Header;
