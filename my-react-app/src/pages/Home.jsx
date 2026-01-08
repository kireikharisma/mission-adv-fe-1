import { useEffect, useState } from "react";
import {
  getContinueWatching,
  addContinueWatching,
  deleteContinueWatching,
} from "../services/continueWatchingApi";
import HeroSection from "../components/organisms/HeroSection";
import ContinueWatching from "../components/organisms/ContinueWatchingSection";
import TopToday from "../components/organisms/TopTodaySection";
import FilmTrending from "../components/organisms/TrendingSection";
import NewRelease from "../components/organisms/NewReleaseSection";

export default function Home() {
  const [continueWatching, setContinueWatching] = useState([]);
  const [loading, setLoading] = useState(true);

  // READ
  useEffect(() => {
    const fetchContinueWatching = async () => {
      try {
        const data = await getContinueWatching();
        setContinueWatching(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchContinueWatching();
  }, []);

  // CREATE
  const handleAddContinueWatching = async (movie) => {
    if (continueWatching.some((item) => item.title === movie.title)) return;

    setContinueWatching((prev) => [...prev, movie]);
    await addContinueWatching(movie);
  };

  // DELETE
  const handleRemoveContinueWatching = async (id) => {
    setContinueWatching((prev) => prev.filter((item) => item.id !== id));
    await deleteContinueWatching(id);
  };

  return (
    <>
      <HeroSection />

      {!loading && (
        <ContinueWatching
          data={continueWatching}
          onRemove={handleRemoveContinueWatching}
        />
      )}

      <FilmTrending onPlay={handleAddContinueWatching} />
      <TopToday onPlay={handleAddContinueWatching} />
      <NewRelease onPlay={handleAddContinueWatching} />
    </>
  );
}
