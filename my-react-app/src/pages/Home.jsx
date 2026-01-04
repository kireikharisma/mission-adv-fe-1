import { useState } from "react";
import HomeLayout from "../layouts/HomeLayout";
import HeroSection from "../components/organisms/HeroSection";
import ContinueWatching from "../components/organisms/ContinueWatchingSection";
import TopToday from "../components/organisms/TopTodaySection";
import FilmTrending from "../components/organisms/TrendingSection";
import NewRelease from "../components/organisms/NewReleaseSection";
import Cover1 from "../assets/images/cover-content-1.png";

export default function Home() {
  const [continueWatching, setContinueWatching] = useState([]);

  // CREATE
  const addToContinueWatching = (movie) => {
    setContinueWatching((prev) => {
      if (prev.find((item) => item.id === movie.id)) return prev;
      return [...prev, movie];
    });
  };

  // DELETE
  const removeContinueWatching = (id) => {
    setContinueWatching(continueWatching.filter((item) => item.id !== id));
  };

  return (
    <>
      <HeroSection />

      <ContinueWatching
        data={continueWatching}
        onRemove={removeContinueWatching}
      />

      <FilmTrending onPlay={addToContinueWatching} />
      <TopToday onPlay={addToContinueWatching} />
      <NewRelease onPlay={addToContinueWatching} />
    </>
  );
}
