// Saves my public GitHub profile as a file for the GitHub page, so visitors need no server and no key.
// Usage: GITHUB_TOKEN=... node scripts/save-github.mjs dist/github.json
import { writeFileSync } from "node:fs";
import { setTimeout as sleep } from "node:timers/promises";
import { fileURLToPath } from "node:url";

const LOGIN = "llegaspo";
const ATTEMPTS = 3;

const QUERY = `
query ($login: String!) {
  user(login: $login) {
    name
    login
    avatarUrl
    bio
    url
    followers { totalCount }
    following { totalCount }

    sourceRepos: repositories(first: 30, ownerAffiliations: OWNER, isFork: false, privacy: PUBLIC, orderBy: {field: UPDATED_AT, direction: DESC}) {
      nodes {
        name
        description
        url
        stargazerCount
        forkCount
        updatedAt
        primaryLanguage {
          name
          color
        }
      }
    }

    forkRepos: repositories(first: 30, ownerAffiliations: OWNER, isFork: true, privacy: PUBLIC, orderBy: {field: UPDATED_AT, direction: DESC}) {
      nodes {
        name
        description
        url
        stargazerCount
        forkCount
        updatedAt
        primaryLanguage {
          name
          color
        }
      }
    }

    contributionsCollection {
      contributionCalendar {
        totalContributions
        weeks {
          contributionDays {
            contributionCount
            date
            color
          }
        }
      }
    }
  }
}
`;

async function readProfile(token) {
  const response = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify({ query: QUERY, variables: { login: LOGIN } }),
    signal: AbortSignal.timeout(30_000),
  });
  if (!response.ok) throw new Error(`GitHub answered ${response.status}`);
  const { data, errors } = await response.json();
  if (errors) throw new Error(`GitHub refused: ${errors.map((error) => error.message).join("; ")}`);
  if (!data?.user?.contributionsCollection?.contributionCalendar)
    throw new Error("GitHub sent no profile or no contributions");
  return { data: { user: data.user } };
}

export async function saveGithub(file, token, { wait = 5000 } = {}) {
  if (!token) throw new Error("Set GITHUB_TOKEN first");
  for (let attempt = 1; ; attempt++) {
    try {
      const profile = await readProfile(token);
      writeFileSync(file, JSON.stringify(profile));
      return profile;
    } catch (error) {
      if (attempt === ATTEMPTS) throw error;
      await sleep(wait);
    }
  }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const { data } = await saveGithub(process.argv[2] ?? "dist/github.json", process.env.GITHUB_TOKEN);
  const { totalContributions } = data.user.contributionsCollection.contributionCalendar;
  console.log(`Saved ${data.user.sourceRepos.nodes.length} repositories and ${totalContributions} contributions`);
}
