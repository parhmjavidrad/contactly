
function SearchBar({ search, setSearch }) {
  return (
    <div className="search-wrapper">
      <span className="search-icon">⌕</span>

      <input
        type="search"
        aria-label="جست‌وجوی مخاطبان"
        placeholder="جست‌وجو با نام، نام خانوادگی، ایمیل یا شماره تماس…"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {search && (
        <button
          type="button"
          aria-label="پاک کردن جست‌وجو"
          className="clear-search"
          onClick={() => setSearch("")}
        >
          ×
        </button>
      )}
    </div>
  );
}

export default SearchBar;
