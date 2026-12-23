export const formatDate = (dateString: string) => {
  const date = new Date(dateString);
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(date);
};

/** From no contributions to most. */
export const contributionColor = (count: number) => {
  if (count === 0) return "#e4e2ea";
  if (count <= 2) return "#bcd0f5";
  if (count <= 5) return "#6d93e0";
  if (count <= 10) return "#1746a8";
  return "#0d2c6e";
};
