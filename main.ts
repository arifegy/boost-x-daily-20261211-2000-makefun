// Validator for the make.fun Boost-X daily entry boost-x-daily-20261211-2000.
//
// The entry is four quote posts from @Arifegy2, each boosting a @makefunai
// pool post at or above the edition's floor post. POSTS.json lists the four
// quote-post URLs and POST_TEXTS.md records their exact texts. This script
// checks both files against the edition rules and exits non-zero on any
// problem, so a broken entry can never be submitted by accident.
//
// Run it with: node main.ts

import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const SLUG = "boost-x-daily-20261211-2000";
const FLOOR_POST_ID = "2130517402744131860";
const PLAY_CODE = "makefun-olive-rooster-oarlock";
const ACCOUNT = "Arifegy2";
const EXPECTED_POSTS = 4;

const POST_URL_PATTERN = new RegExp(
  `^https://x\\.com/${ACCOUNT}/status/(\\d+)$`,
);

const here = dirname(fileURLToPath(import.meta.url));

function fail(message: string): never {
  console.error(`${SLUG}: error: ${message}`);
  process.exit(1);
}

function readEntryFile(name: string): string {
  try {
    return readFileSync(join(here, name), "utf8");
  } catch {
    fail(`cannot read ${name} next to main.ts`);
  }
}

function loadPosts(): string[] {
  const raw = readEntryFile("POSTS.json");
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    fail("POSTS.json is not valid JSON");
  }
  const posts = (parsed as { posts?: unknown }).posts;
  if (!Array.isArray(posts) || posts.some((p) => typeof p !== "string")) {
    fail('POSTS.json must be an object shaped { "posts": string[] }');
  }
  return posts as string[];
}

function statusIdOf(url: string): bigint {
  const match = POST_URL_PATTERN.exec(url);
  if (match === null) {
    fail(`post URL is not an @${ACCOUNT} status URL: ${url}`);
  }
  return BigInt(match[1]);
}

function validatePosts(posts: string[]): void {
  if (posts.length !== EXPECTED_POSTS) {
    fail(`expected exactly ${EXPECTED_POSTS} posts, found ${posts.length}`);
  }
  if (new Set(posts).size !== posts.length) {
    fail("post URLs must all be distinct");
  }
  const floor = BigInt(FLOOR_POST_ID);
  for (const url of posts) {
    if (statusIdOf(url) <= floor) {
      fail(`post ${url} is not above the floor post ${FLOOR_POST_ID}`);
    }
  }
}

function validateTexts(posts: string[]): void {
  const texts = readEntryFile("POST_TEXTS.md");
  if (!texts.includes(PLAY_CODE)) {
    fail(`POST_TEXTS.md does not contain the play code ${PLAY_CODE}`);
  }
  if (!texts.includes("make.fun")) {
    fail('POST_TEXTS.md does not mention "make.fun"');
  }
  for (const url of posts) {
    if (!texts.includes(url)) {
      fail(`POST_TEXTS.md does not contain post URL ${url} from POSTS.json`);
    }
  }
}

function main(): void {
  const posts = loadPosts();
  validatePosts(posts);
  validateTexts(posts);
  console.log(
    `${SLUG}: floor post ${FLOOR_POST_ID}; POSTS.json ok, ${posts.length} post(s) listed`,
  );
}

main();
