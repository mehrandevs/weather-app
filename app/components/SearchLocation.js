"use client";
import React, { useEffect, useState } from "react";
import { FiMapPin, FiSearch, FiArrowUpLeft } from "react-icons/fi";
import geocoding from "../services/geocoding";
import { toast } from "react-toastify";
import { getUserLocation } from "../utils/getUserLocation";
const SearchLocation = ({ onLocationChange }) => {
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [results, setResults] = useState([]);
  const [error, setError] = useState(null);
  const [selectedLocation, setSelectedLocation] = useState(null);

  useEffect(() => {
    onLocationChange(selectedLocation);
  }, [selectedLocation]);

  useEffect(() => {
    let timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    const city = timeZone.split("/").pop();

    const initialLocation = JSON.parse(localStorage.getItem("location"));

    if (initialLocation) {
      setSelectedLocation(initialLocation);
      setLoading(false);

      return;
    } else {
      const fetchLocation = async () => {
        try {
          const data = await geocoding(city);
          if (!data.results || data.results.length === 0) {
            return;
          }
          const results = data.results[0];
          setSelectedLocation({
            city: results.name,
            province: results.admin1,
            country: results.country,
            latitude: results.latitude,
            longitude: results.longitude,
          });
        } catch (error) {
          toast.error(error.message);
        } finally {
          setLoading(false);
        }
      };
      fetchLocation();
    }
  }, []);

  const handleSearch = async (value) => {
    setSearch(value);
    setResults([]);
    setError("");

    if (!value.trim()) {
      setLoading(false);
      return;
    }
    setLoading(true);

    try {
      const data = await geocoding(value);
      if (!data.results || data.results.length === 0) {
        setError("No locations found.");
        return;
      }

      setResults(data.results);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleLocationSelect = async (select) => {
    const location = select;
    const selected = {
      city: location.name,
      province: location.admin1,
      country: location.country,
      latitude: location.latitude,
      longitude: location.longitude,
    };
    setSelectedLocation(selected);
    localStorage.setItem("location", JSON.stringify(selected));
    setSearch("");
    setResults([]);
    setError(null);
  };

  const handleMyLocation = async () => {
    try {
      const coords = await getUserLocation();
      setLoading(true);
      const res = await fetch(`
        https://nominatim.openstreetmap.org/reverse?lat=${coords.latitude}&lon=${coords.longitude}&format=jsonv2&accept-language=en
        `);
      if (!res.ok) {
        toast.error("Failed to get location details.");
        return;
      }

      const data = await res.json();
      console.log(data);
      const selected = {
        city:
          data.address.city ||
          data.address.town ||
          data.address.village ||
          data.address.municipality ||
          data.address.hamlet,
        province: data.address.state,
        country: data.address.country,
        latitude: data.lat,
        longitude: data.lon,
      };
      setSelectedLocation(selected);
      localStorage.setItem("location", JSON.stringify(selected));
    } catch (error) {
      console.log(error.message);
      toast.warning("Please allow location access.");
    } finally {
      setLoading(false);
    }
    setSearch("");
    setResults([]);
    setError(null);
  };

  return (
    <header className="flex flex-wrap items-center justify-between gap-5 border-b border-white/10 pb-6">
      <h1 className="text-2xl font-semibold">
        Weather<span className="text-sky-300">.</span>
      </h1>

      <div className="flex items-center gap-2 text-sm text-white/80">
        <FiMapPin className="shrink-0" />

        {loading ? (
          <div className="flex flex-col gap-2">
            <div className="h-3.5 w-24 animate-pulse rounded-md bg-white/15" />
            <div className="h-2.5 w-36 animate-pulse rounded-md bg-white/10" />
          </div>
        ) : selectedLocation ? (
          <div className="min-w-0 flex-1">
            <p className="text-sm font-medium text-white">
              {selectedLocation.city}
            </p>
            <p className="text-xs text-white/45">
              {[selectedLocation.province, selectedLocation.country]
                .filter(Boolean)
                .join(", ")}
            </p>
          </div>
        ) : (
          "Search result"
        )}
      </div>

      <div className="relative min-w-[220px] flex-1 lg:max-w-xl">
        <div className="flex items-center overflow-hidden rounded-xl border border-white/10 bg-white/10 transition-all duration-300 focus-within:border-white/25 focus-within:bg-white/15 focus-within:ring-4 focus-within:ring-white/5">
          <FiSearch className="ml-4 shrink-0 text-white/50" />

          <input
            placeholder="Search area here..."
            className="min-w-0 flex-1 bg-transparent px-4 py-3.5 text-sm text-white outline-none placeholder:text-white/50"
            value={search}
            onChange={(e) => handleSearch(e.target.value)}
          />

          {loading && (
            <div className="mr-4 size-4 animate-spin rounded-full border-2 border-white/20 border-t-white" />
          )}
        </div>
        {search.trim() && (
          <div className="absolute top-full right-0 left-0 z-50 mt-3 overflow-hidden rounded-2xl border border-white/15 bg-slate-900/70 shadow-2xl shadow-black/20 backdrop-blur-2xl">
            {loading && (
              <p className="px-5 py-4 text-sm text-white/60">
                Searching locations...
              </p>
            )}

            {error && <p className="px-5 py-4 text-sm text-red-300">{error}</p>}

            <button
              className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left transition-colors hover:bg-white/10"
              onClick={handleMyLocation}
            >
              <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-white/10">
                <FiMapPin className="text-white/70" />
              </div>

              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-white">
                  My Location
                </p>
              </div>

              <FiArrowUpLeft className="text-white/30" />
            </button>

            {!loading && !error && results.length > 0 && (
              <div className="p-2">
                {results.map((result, index) => {
                  return (
                    <button
                      key={`${result.id}-${index}`}
                      onClick={() => handleLocationSelect(result)}
                      className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left transition-colors hover:bg-white/10"
                    >
                      <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-white/10">
                        <FiMapPin className="text-white/70" />
                      </div>

                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium text-white">
                          {result.name}
                        </p>
                        <p className="truncate text-xs text-white/45">
                          {[result.admin1, result.country]
                            .filter(Boolean)
                            .join(", ")}
                        </p>
                      </div>

                      <FiArrowUpLeft className="text-white/30" />
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>
    </header>
  );
};

export default SearchLocation;
