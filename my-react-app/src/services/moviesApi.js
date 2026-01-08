const API_URL = "https://6957e2a7f7ea690182d360c9.mockapi.io/movies";

export const getMovies = async () => {
  const res = await fetch(API_URL);
  if (!res.ok) {
    throw new Error("Failed to fetch movies");
  }
  return res.json();
};
