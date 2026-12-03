/**
 * Deploy Service — triggers a GitHub Actions rebuild via workflow_dispatch.
 *
 * Requires env variable NEXT_PUBLIC_GITHUB_DEPLOY_TOKEN with a
 * fine-grained PAT that has "Actions: Read & Write" permission on the repo.
 *
 * The repo owner/name are read from NEXT_PUBLIC_GITHUB_REPO
 * (e.g. "alephsramosdev/i-fast-sistemas-construtivos").
 */

const GITHUB_TOKEN = process.env.NEXT_PUBLIC_GITHUB_DEPLOY_TOKEN ?? "";
const GITHUB_REPO = process.env.NEXT_PUBLIC_GITHUB_REPO ?? "";
const WORKFLOW_FILE = "deploy.yml";
const DEFAULT_BRANCH = "main";

/**
 * Trigger GitHub Pages rebuild via workflow_dispatch.
 * Fails silently (logs to console) so it never blocks the admin flow.
 */
export async function triggerDeploy(): Promise<void> {
  if (!GITHUB_TOKEN || !GITHUB_REPO) {
    console.warn(
      "[deployService] Missing NEXT_PUBLIC_GITHUB_DEPLOY_TOKEN or NEXT_PUBLIC_GITHUB_REPO — skipping deploy trigger.",
    );
    return;
  }

  const url = `https://api.github.com/repos/${GITHUB_REPO}/actions/workflows/${WORKFLOW_FILE}/dispatches`;

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: {
        Accept: "application/vnd.github+json",
        Authorization: `Bearer ${GITHUB_TOKEN}`,
        "X-GitHub-Api-Version": "2022-11-28",
      },
      body: JSON.stringify({ ref: DEFAULT_BRANCH }),
    });

    if (res.status === 204) {
      console.info("[deployService] Rebuild triggered successfully.");
    } else {
      const body = await res.text();
      console.error(`[deployService] GitHub API responded with ${res.status}: ${body}`);
    }
  } catch (err) {
    console.error("[deployService] Failed to trigger rebuild:", err);
  }
}
