import { formatDate } from "../../utils/helper";

export type Repository = {
  name: string;
  description: string | null;
  url: string;
  stargazerCount: number;
  forkCount: number;
  updatedAt: string;
  primaryLanguage: { name: string; color: string } | null;
};

const count = (total: number, word: string) =>
  total > 0 && `${total} ${word}${total === 1 ? "" : "s"}`;

export default function RepoCard({ repo }: { repo: Repository }) {
  const details = [
    repo.primaryLanguage?.name,
    count(repo.stargazerCount, "star"),
    count(repo.forkCount, "fork"),
    `Updated ${formatDate(repo.updatedAt)}`,
  ].filter(Boolean);

  return (
    <article>
      <h3>
        <a href={repo.url} target="_blank" rel="noreferrer">
          {repo.name}
        </a>
      </h3>
      {repo.description && <p>{repo.description}</p>}
      <p className="repos-details">{details.join(", ")}</p>
    </article>
  );
}
