import SearchBar from "@/components/common/SearchBar";

const StoreSearch = ({ search, setSearch }) => {
  return (
    <div className="mt-10">
      <SearchBar
        value={search}
        onChange={setSearch}
        placeholder="Search stores, restaurants, medicines..."
      />
    </div>
  );
};

export default StoreSearch;
