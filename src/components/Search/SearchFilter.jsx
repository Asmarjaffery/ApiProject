import { useState } from "react";
import styles from "./search_filter.module.css"; 

export default function SearchFilter({ onSearch, onFilter, categories }) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");

  const handleSearch = (e) => {
    setSearch(e.target.value);
    onSearch(e.target.value);
  };

  const handleCategory = (e) => {
    setCategory(e.target.value);
    onFilter(e.target.value);
  };

  return (
    <div className={styles.searchFilterWrapper}>
      <div className={styles.searchInputWrapper}>
        <svg
          className={styles.searchIcon}
          xmlns="http://www.w3.org/2000/svg"
          width="16" height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#aaa"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="11" cy="11" r="8" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={handleSearch}
        />
      </div>

      <div className={styles.selectWrapper}>
        <select value={category} onChange={handleCategory}>
          <option value="all">All Categories</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
      </div>
    </div>
  );
}