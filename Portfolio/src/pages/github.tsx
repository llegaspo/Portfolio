import { useEffect, useState } from "react";
import RepoCard, { type Repository } from "../components/github/repoCard";
import TopBar from "../components/layout/topBar";
import { PROFILE } from "../data/portfolio";
import { usePageTitle } from "../lib/usePageTitle";
import { fetchJson } from "../utils/api";
import { contributionColor } from "../utils/helper";

type User = {
  name: string;
  login: string;
  avatarUrl: string;
  bio: string | null;
  url: string;
  followers: { totalCount: number };
  following: { totalCount: number };
  sourceRepos: { nodes: Repository[] };
  forkRepos: { nodes: Repository[] };
  contributionsCollection: {
    contributionCalendar: {
      totalContributions: number;
      weeks: {
        contributionDays: { contributionCount: number; date: string }[];
      }[];
    };
  };
};

type Answer = { errors?: unknown[]; data?: { user: User | null } };

function Repositories({ title, list }: { title: string; list: Repository[] }) {
  return (
    <section>
      <h2>
        {title} <small>{list.length}</small>
      </h2>
      <div className="repos">
        {list.map((repo) => (
          <RepoCard key={repo.name} repo={repo} />
        ))}
      </div>
    </section>
  );
}

function Profile({ user }: { user: User }) {
  const { totalContributions, weeks } =
    user.contributionsCollection.contributionCalendar;

  return (
    <>
      <div className="github-profile">
        <img src={user.avatarUrl} alt="" width="96" height="96" />
        <div>
          <h1>{user.name}</h1>
          <p>
            <a href={user.url} target="_blank" rel="noreferrer">
              @{user.login}
            </a>
          </p>
          {user.bio && <p>{user.bio}</p>}
          <p>
            {user.followers.totalCount} followers, {user.following.totalCount} following
          </p>
        </div>
      </div>

      <section>
        <h2>Contributions</h2>
        <p>{totalContributions} contributions in the last year</p>
        {/* Decoration: the total above says the same thing in words. */}
        <div className="contributions" aria-hidden="true">
          {weeks.map(({ contributionDays }) => (
            <div key={contributionDays[0]?.date}>
              {contributionDays.map(({ date, contributionCount }) => (
                <div
                  key={date}
                  style={{ backgroundColor: contributionColor(contributionCount) }}
                  title={`${date}: ${contributionCount} contributions`}
                />
              ))}
            </div>
          ))}
        </div>
      </section>

      <Repositories title="Repositories" list={user.sourceRepos.nodes} />
      {user.forkRepos.nodes.length > 0 && (
        <Repositories title="Forks" list={user.forkRepos.nodes} />
      )}
    </>
  );
}

export default function Github() {
  usePageTitle("GitHub");
  const [user, setUser] = useState<User | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    fetchJson<Answer>("/github.json")
      .then(({ errors, data }) => {
        if (errors || !data?.user) throw new Error("GitHub sent no profile");
        setUser(data.user);
      })
      .catch((error: unknown) => {
        console.error(error);
        setFailed(true);
      });
  }, []);

  return (
    <>
      <TopBar />
      <main className="band github">
        <div className="wrap">
          {user && <Profile user={user} />}
          {!user && <h1>GitHub</h1>}
          {!user && !failed && <p className="page-intro">Loading my projects…</p>}
          {failed && (
            <>
              <p className="page-intro">My GitHub activity didn’t load.</p>
              <a
                className="button"
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
              >
                View my GitHub profile
              </a>
            </>
          )}
        </div>
      </main>
    </>
  );
}
