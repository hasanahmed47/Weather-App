import { useEffect, useRef, useState, useCallback } from "react";
import { fetchLocationSuggestions } from "../services/geocoding";

/** Debounced callback + cancel support */
function useDebouncedCallback(callback, delay = 400) {
  const timeoutRef = useRef(null);
  const latestCb = useRef(callback);

  useEffect(() => {
    latestCb.current = callback;
  }, [callback]);

  const debounced = useCallback(
    (...args) => {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = setTimeout(() => latestCb.current(...args), delay);
    },
    [delay]
  );

  const cancel = useCallback(() => {
    clearTimeout(timeoutRef.current);
  }, []);

  // cleanup on unmount
  useEffect(() => cancel, [cancel]);

  return { debounced, cancel };
}

function formatLabel(item) {
  return `${item.name}${item.state ? ", " + item.state : ""}, ${item.country}`;
}

export default function SearchBar({ onSearch }) {
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [loading, setLoading] = useState(false);

  const wrapperRef = useRef(null);

  // Used to ignore stale results (older requests)
  const requestIdRef = useRef(0);

  const loadSuggestions = useCallback(async (text) => {
    const q = text.trim();
    if (!q) {
      setSuggestions([]);
      setLoading(false);
      return;
    }

    const myRequestId = ++requestIdRef.current;
    setLoading(true);

    try {
      const results = await fetchLocationSuggestions(q);

      // Ignore if another request happened after this one
      if (myRequestId !== requestIdRef.current) return;

      setSuggestions(results || []);
    } catch (err) {
      if (myRequestId !== requestIdRef.current) return;
      console.error(err);
      setSuggestions([]);
    } finally {
      if (myRequestId !== requestIdRef.current) return;
      setLoading(false);
    }
  }, []);

  const { debounced, cancel } = useDebouncedCallback(loadSuggestions, 400);

  const clearDropdown = () => {
    // increment request id so in-flight responses are ignored
    requestIdRef.current++;
    cancel();
    setLoading(false);
    setSuggestions([]);
  };

  const clearAll = () => {
    clearDropdown();
    setQuery("");
  };

  const onChange = (e) => {
    const value = e.target.value;
    setQuery(value);
    debounced(value);
  };

  const onSubmit = (e) => {
    e.preventDefault();
    const text = query.trim();
    if (!text) {
      clearDropdown(); // still close dropdown if empty
      return;
    }

    clearAll();       // ✅ closes suggestions on Enter
    onSearch(text);
  };

  const onSelect = (item) => {
    clearAll(); // closes suggestions too
    onSearch(formatLabel(item));
  };

  // click outside → close suggestions
  useEffect(() => {
    const handleClick = (e) => {
      if (!wrapperRef.current) return;
      if (!wrapperRef.current.contains(e.target)) clearDropdown();
    };
    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);

  return (
    <div className="search-bar" ref={wrapperRef}>
      <form onSubmit={onSubmit} role="search">
        <label htmlFor="city-input" className="sr-only">
          Search city
        </label>

        <input className="search-input" type="text" placeholder="Search city or Country" value={query} onChange={onChange}
          aria-label="Search city"
          autoComplete="off"
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              // ✅ Close dropdown immediately when Enter is pressed
              clearDropdown();
            }
            if (e.key === "Escape") {
              clearDropdown();
            }
          }}
        />

        <button className="search-button" type="submit">
          Search
        </button>
      </form>

      {(loading || suggestions.length > 0) && (
        <ul className="suggestions" role="listbox">
          {loading && <li className="suggestion-muted">Searching…</li>}

          {!loading &&
            suggestions.map((s, i) => (
              <li
                key={`${s.name}-${s.lat}-${s.lon}-${i}`}
                role="option"
                onClick={() => onSelect(s)}
              >
                {s.name}
                {s.state ? ", " + s.state : ""} — {s.country}
              </li>
            ))}
        </ul>
      )}
    </div>
  );
}
