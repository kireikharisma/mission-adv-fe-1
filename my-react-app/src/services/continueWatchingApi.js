const BASE_URL =
  "https://6957e2a7f7ea690182d360c9.mockapi.io/continue-watching";

export const getContinueWatching = async () => {
  const res = await fetch(BASE_URL);
  if (!res.ok) throw new Error("Failed to fetch continue watching");

  return res.json();
};

export const addContinueWatching = async (movie) => {
  const res = await fetch(BASE_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(movie),
  });
  return res.json();
};

export const deleteContinueWatching = async (id) => {
  await fetch(`${BASE_URL}/${id}`, {
    method: "DELETE",
  });
};
