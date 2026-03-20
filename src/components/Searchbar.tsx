"use client";

type SearchBarProps = {
  setSearchQuery: (query: string) => void;
};

const SearchBar = ({ setSearchQuery }: SearchBarProps) => {
  return (
    <div style={{ marginBottom: "1rem" }}>
      <input
        type="text"
        placeholder="pon aqui lo q quieras buscar rey"
        onChange={(e) => setSearchQuery(e.target.value)}
        style={{ padding: "0.5rem", width: "100%", maxWidth: "400px" }}
      />
    </div>
  );
};

export default SearchBar;