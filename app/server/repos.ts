import { Octokit } from "octokit";
export const repos = async () => {
  const octokit = new Octokit();
  const data = await octokit.request("GET /search/repositories", {
    q: "language:typescript stars:>20 created:>2025-06-01",
    sort: "stars",
    order: "asc",
    per_page: 10,
  });
  return data.data.items;
};
