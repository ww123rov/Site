import { execFileSync } from "node:child_process";
import { existsSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const dist = join(root, "dist");
const gitDir = join(root, ".git");
const indexFile = join(gitDir, "gh-pages-index");
const branch = "gh-pages";
const branchRef = `refs/heads/${branch}`;
const remoteRef = `refs/remotes/origin/${branch}`;

if (!existsSync(join(dist, "index.html"))) {
  console.error("Нет dist/index.html — сначала npm run build");
  process.exit(1);
}

const git = (...args) =>
  execFileSync("git", args, {
    cwd: dist,
    encoding: "utf8",
    stdio: ["ignore", "pipe", "inherit"],
    env: { ...process.env, GIT_DIR: gitDir, GIT_WORK_TREE: dist, GIT_INDEX_FILE: indexFile },
  }).trim();

const head = execFileSync("git", ["rev-parse", "--short", "HEAD"], {
  cwd: root,
  encoding: "utf8",
}).trim();

let parent = null;
if (git("ls-remote", "--refs", "origin", branchRef)) {
  git("fetch", "--no-tags", "--no-write-fetch-head", "origin", `+${branchRef}:${remoteRef}`);
  parent = git("rev-parse", "--verify", remoteRef);
}

writeFileSync(join(dist, ".nojekyll"), "");
writeFileSync(join(dist, ".gitattributes"), "* -text\n");
rmSync(indexFile, { force: true });

git("add", "-A", "-f", ".");
const tree = git("write-tree");

const message = `Опубликовать сборку ${head}`;
const commit = parent
  ? git("commit-tree", tree, "-p", parent, "-m", message)
  : git("commit-tree", tree, "-m", message);

rmSync(indexFile, { force: true });

git("push", "origin", `${commit}:${branchRef}`);
git("update-ref", branchRef, commit);
console.log(`${branch} -> ${commit.slice(0, 7)} (сборка ${head})`);
