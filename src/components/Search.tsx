import { useDebounce } from "react-use";
import { useState } from "react";
interface Props {
  searchTerm: string;
  setSearchTerm: React.Dispatch<React.SetStateAction<string>>;
}

function Search({ searchTerm, setSearchTerm }: Props) {
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState("");
  useDebounce(() => setDebouncedSearchTerm(searchTerm), 700, [searchTerm]);
  return (
    <form className="search" role="search" onSubmit={(e) => e.preventDefault()}>
      <img className="searchIcon" src="/search.svg" alt="" aria-hidden="true" />
      <input
        type="search"
        value={searchTerm}
        placeholder="Search through thousands of movies"
        onChange={(e) => setSearchTerm(e.target.value)}
        aria-label="Search movies"
      />
    </form>
  );
}
export default Search;
