#!/usr/bin/env node
/**
 * End-to-end smoke test for the Aurelia gemstones platform.
 *
 * Covers the client brief's critical paths:
 *  1. Public storefront + stone catalog render
 *  2. Geo-restriction (worldwide except African countries)
 *  3. Community join + posting + liking + commenting
 *  4. Admin login, analytics counts (people interacted / joined)
 *  5. Admin add member, permanent removal "forever", session invalidation, re-join block
 *
 * Usage: node scripts/smoke-test.mjs [baseUrl]
 *        SMOKE_BASE_URL=http://localhost:3100 node scripts/smoke-test.mjs
 */

import fs from "node:fs";
import path from "node:path";

const BASE_URL = (
  process.argv[2] ||
  process.env.SMOKE_BASE_URL ||
  "http://localhost:3100"
).replace(/\/$/, "");

const REPORT_FILE = path.join(process.cwd(), "smoke-report.txt");
const ADMIN1_EMAIL = process.env.ADMIN1_EMAIL || "admin1@aurelia.com";
const ADMIN1_PASSWORD = process.env.ADMIN1_PASSWORD || "AureliaAdmin1!2026";

const runId = Date.now().toString(36);
const joinedEmail = `smoke.member.${runId}@investor.example`;
const adminAddedEmail = `smoke.added.${runId}@investor.example`;

const results = [];

function record(name, passed, detail = "") {
  results.push({ name, passed, detail });
  const tag = passed ? "PASS" : "FAIL";
  console.log(`[${tag}] ${name}${detail ? ` — ${detail}` : ""}`);
}

function check(name, condition, detail = "") {
  record(name, Boolean(condition), condition ? detail : detail || "assertion failed");
  return Boolean(condition);
}

class CookieJar {
  constructor() {
    this.cookies = new Map();
  }

  absorb(setCookieHeaders) {
    for (const header of setCookieHeaders) {
      const [pair] = header.split(";");
      const eq = pair.indexOf("=");
      if (eq <= 0) continue;
      const name = pair.slice(0, eq).trim();
      const value = pair.slice(eq + 1).trim();
      if (!value) this.cookies.delete(name);
      else this.cookies.set(name, value);
    }
  }

  header() {
    return [...this.cookies.entries()].map(([k, v]) => `${k}=${v}`).join("; ");
  }
}

async function request(urlPath, options = {}) {
  const { method = "GET", body, headers = {}, jar } = options;
  const requestHeaders = { ...headers };
  if (body !== undefined) requestHeaders["Content-Type"] = "application/json";
  if (jar && jar.header()) requestHeaders.Cookie = jar.header();

  const res = await fetch(`${BASE_URL}${urlPath}`, {
    method,
    redirect: "manual",
    headers: requestHeaders,
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });

  const text = await res.text();
  let json = null;
  try {
    json = JSON.parse(text);
  } catch {
    /* not JSON */
  }

  const setCookies = res.headers.getSetCookie?.() ?? [];
  if (jar) jar.absorb(setCookies);

  return { status: res.status, headers: res.headers, text, json };
}

/* ------------------------------------------------------------------ */
/* 1. Public storefront                                                */
/* ------------------------------------------------------------------ */
async function testPublicPages() {
  const home = await request("/");
  check("GET / renders the storefront", home.status === 200 && home.text.length > 2000, `status ${home.status}`);

  const products = await request("/products");
  check("GET /products renders", products.status === 200, `status ${products.status}`);

  const community = await request("/community");
  check("GET /community renders", community.status === 200, `status ${community.status}`);

  const restricted = await request("/restricted");
  check("GET /restricted renders", restricted.status === 200, `status ${restricted.status}`);

  const robots = await request("/robots.txt");
  check("GET /robots.txt renders", robots.status === 200, `status ${robots.status}`);

  const sitemap = await request("/sitemap.xml");
  check("GET /sitemap.xml renders", sitemap.status === 200, `status ${sitemap.status}`);

  const stones = await request("/api/stones");
  const stoneList = stones.json?.stones ?? [];
  check(
    "GET /api/stones returns the gemstone catalog",
    stones.status === 200 && stoneList.length >= 8,
    `${stoneList.length} stones`,
  );

  const firstSlug = stoneList[0]?.slug;
  if (firstSlug) {
    const detail = await request(`/products/${firstSlug}`);
    check("GET /products/[slug] renders a stone detail page", detail.status === 200, `status ${detail.status}`);
  }
}

/* ------------------------------------------------------------------ */
/* 2. Geo restriction: worldwide except African countries              */
/* ------------------------------------------------------------------ */
async function testGeoRestriction() {
  const africanCodes = ["ZW", "ZA", "NG", "KE", "EG", "GH", "TZ", "MA"];
  for (const code of africanCodes) {
    const res = await request("/", { headers: { "cf-ipcountry": code } });
    check(
      `cf-ipcountry ${code} (Africa) is blocked with 451`,
      res.status === 451 && /Access Restricted/i.test(res.text),
      `status ${res.status}`,
    );
  }

  const allowedCodes = ["US", "GB", "CH", "AE", "DE", "SG", "AU", "JP", "BR", "CA"];
  for (const code of allowedCodes) {
    const res = await request("/", { headers: { "cf-ipcountry": code } });
    check(`cf-ipcountry ${code} (outside Africa) is allowed`, res.status === 200, `status ${res.status}`);
  }

  const apiBlocked = await request("/api/stones", { headers: { "cf-ipcountry": "ZA" } });
  check(
    "API requests from Africa return 451 GEO_RESTRICTED",
    apiBlocked.status === 451 && apiBlocked.json?.code === "GEO_RESTRICTED",
    `status ${apiBlocked.status}`,
  );

  const joinBlocked = await request("/api/community/join", {
    method: "POST",
    body: {
      name: "Blocked Person",
      email: `blocked.${runId}@example.com`,
      country: "Kenya",
      password: "Password123!",
    },
  });
  check(
    "Community join from an African country is rejected (451)",
    joinBlocked.status === 451,
    `status ${joinBlocked.status}`,
  );

  const registerBlocked = await request("/api/auth/register", {
    method: "POST",
    body: {
      name: "Blocked Registrant",
      email: `blocked2.${runId}@example.com`,
      country: "South Africa",
      password: "Password123!",
    },
  });
  check(
    "Registration from an African country is rejected (451)",
    registerBlocked.status === 451,
    `status ${registerBlocked.status}`,
  );
}

/* ------------------------------------------------------------------ */
/* 3. Community join + interaction flow                                 */
/* ------------------------------------------------------------------ */
async function testCommunityFlow() {
  const before = await request("/api/community");
  const membersBefore = before.json?.activeMembersCount ?? 0;

  const memberJar = new CookieJar();
  const join = await request("/api/community/join", {
    method: "POST",
    jar: memberJar,
    body: {
      name: "Smoke Tester",
      email: joinedEmail,
      country: "United Kingdom",
      password: "SmokePass123!",
    },
  });
  check("Visitor can join the community", join.status === 201 && join.json?.user?.email === joinedEmail, `status ${join.status}`);

  const feed = await request("/api/community", { jar: memberJar });
  check(
    "Member is recognised as an active community member",
    feed.json?.currentUser?.email === joinedEmail && feed.json?.currentUser?.communityMember === true,
    `currentUser ${feed.json?.currentUser?.email ?? "none"}`,
  );
  check(
    "Active member counter increases after joining",
    (feed.json?.activeMembersCount ?? 0) === membersBefore + 1,
    `${membersBefore} -> ${feed.json?.activeMembersCount}`,
  );

  const post = await request("/api/community/posts", {
    method: "POST",
    jar: memberJar,
    body: {
      title: `Smoke test post ${runId}`,
      topic: "Gemstones",
      content: "Automated smoke test post about emerald allocations.",
    },
  });
  const postId = post.json?.post?.id;
  check("Community member can publish a post", post.status === 201 && Boolean(postId), `status ${post.status}`);

  if (postId) {
    const like = await request(`/api/community/posts/${postId}/like`, { method: "POST", jar: memberJar });
    check("Community member can like a post", like.status === 200 && (like.json?.likesCount ?? 0) >= 1, `status ${like.status}`);

    const comment = await request(`/api/community/posts/${postId}/comments`, {
      method: "POST",
      jar: memberJar,
      body: { content: "Automated smoke test reply." },
    });
    check("Community member can reply to a post", comment.status === 201 || comment.status === 200, `status ${comment.status}`);
  }

  // Anonymous visitor interaction tracking (feeds the admin counters)
  const track = await request("/api/analytics/track", {
    method: "POST",
    body: { type: "page_view", path: "/products", label: "Smoke test page view" },
  });
  check("Anonymous page view is tracked", track.status === 200 && track.json?.ok === true, `status ${track.status}`);

  return { memberJar, postId };
}

/* ------------------------------------------------------------------ */
/* 4 + 5. Admin: analytics, members, permanent removal                 */
/* ------------------------------------------------------------------ */
async function testAdminControls(memberJar, memberPostId) {
  const adminJar = new CookieJar();
  const login = await request("/api/auth/login", {
    method: "POST",
    jar: adminJar,
    body: { email: ADMIN1_EMAIL, password: ADMIN1_PASSWORD },
  });
  if (!check("Administrator can sign in", login.status === 200 && login.json?.user?.role === "admin", `status ${login.status}`)) {
    return;
  }

  const memberOnAdmin = await request("/api/admin/overview", { jar: memberJar });
  check("Community member cannot access admin APIs", memberOnAdmin.status === 401, `status ${memberOnAdmin.status}`);

  const overviewBefore = await request("/api/admin/overview", { jar: adminJar });
  const metricsBefore = overviewBefore.json?.metrics;
  check("Admin overview returns analytics metrics", overviewBefore.status === 200 && Boolean(metricsBefore), `status ${overviewBefore.status}`);
  if (!metricsBefore) return;

  check(
    "Admin sees number of people who interacted (unique visitors)",
    metricsBefore.uniqueVisitorsInteracted >= 1,
    `${metricsBefore.uniqueVisitorsInteracted} unique visitors / ${metricsBefore.totalInteractions} interactions`,
  );
  check(
    "Admin sees total community members joined",
    metricsBefore.communityMembersCount >= 1,
    `${metricsBefore.communityMembersCount} members`,
  );
  check(
    "Interaction breakdown counts community joins",
    (overviewBefore.json?.interactionsByType?.community_join ?? 0) >= 1,
    `community_join=${overviewBefore.json?.interactionsByType?.community_join}`,
  );

  // Publish an official update — must appear at the top of the member feed
  const update = await request("/api/admin/community", {
    method: "POST",
    jar: adminJar,
    body: {
      title: `Official smoke update ${runId}`,
      content: "New certified emerald parcel released to community investors.",
      isOfficialUpdate: true,
      pinned: true,
    },
  });
  const updateId = update.json?.post?.id;
  check("Admin can publish an official community update", update.status === 201 && Boolean(updateId), `status ${update.status}`);

  if (updateId) {
    const feed = await request("/api/community", { jar: memberJar });
    const top = feed.json?.posts?.[0];
    check(
      "Official update is pinned at the top of the community feed",
      top?.id === updateId && top?.isOfficialUpdate === true && top?.pinned === true,
      `top post ${top?.title}`,
    );
  }

  // Admin adds a member to the community
  const add = await request("/api/admin/members", {
    method: "POST",
    jar: adminJar,
    body: {
      name: "Admin Added Investor",
      email: adminAddedEmail,
      country: "Switzerland",
      password: "AddedPass123!",
      notes: "invited by admin",
    },
  });
  check("Admin can add a person to the community", add.status === 201 && add.json?.member?.email === adminAddedEmail, `status ${add.status}`);

  // Admin removes them FOREVER
  const remove = await request("/api/admin/members", {
    method: "PATCH",
    jar: adminJar,
    body: { email: adminAddedEmail, action: "remove_forever", reason: "Smoke test removal" },
  });
  check(
    "Admin can remove a member forever",
    remove.status === 200 && (remove.json?.permanentBans ?? []).some((b) => b.email === adminAddedEmail),
    `status ${remove.status}`,
  );

  const relogin = await request("/api/auth/login", {
    method: "POST",
    body: { email: adminAddedEmail, password: "AddedPass123!" },
  });
  check("Permanently removed member can no longer sign in", relogin.status === 403 && relogin.json?.banned === true, `status ${relogin.status}`);

  const rejoin = await request("/api/community/join", {
    method: "POST",
    body: { name: "Admin Added Investor", email: adminAddedEmail, country: "Switzerland", password: "AddedPass123!" },
  });
  check("Permanently removed member cannot rejoin the community", rejoin.status === 403 && rejoin.json?.banned === true, `status ${rejoin.status}`);

  const readd = await request("/api/admin/members", {
    method: "POST",
    jar: adminJar,
    body: { name: "Admin Added Investor", email: adminAddedEmail, country: "Switzerland" },
  });
  check("Admin cannot re-add a permanently removed email", readd.status === 403, `status ${readd.status}`);

  // Remove the self-joined member too and confirm the live session is killed.
  // Snapshot the raw cookie first: a banned response clears the cookie in a jar,
  // so replaying the pre-ban cookie is what actually proves server-side revocation.
  const preBanCookie = memberJar.header();
  const removeJoined = await request("/api/admin/members", {
    method: "PATCH",
    jar: adminJar,
    body: { email: joinedEmail, action: "remove_forever", reason: "Smoke test cleanup" },
  });
  check("Admin can permanently remove a self-joined member", removeJoined.status === 200, `status ${removeJoined.status}`);

  const sessionAfterBan = await request("/api/auth/session", {
    headers: { Cookie: preBanCookie },
  });
  check(
    "Permanently removed member's existing session is revoked",
    sessionAfterBan.status === 403 && sessionAfterBan.json?.banned === true,
    `status ${sessionAfterBan.status}`,
  );

  const feedAfterBan = await request("/api/community", {
    headers: { Cookie: preBanCookie },
  });
  check(
    "Permanently removed member cannot access the community feed",
    feedAfterBan.status === 403 && feedAfterBan.json?.banned === true,
    `status ${feedAfterBan.status}`,
  );

  const postAfterBan = await request("/api/community/posts", {
    method: "POST",
    headers: { Cookie: preBanCookie },
    body: { title: "Banned post", topic: "Market", content: "Should never be published." },
  });
  check(
    "Permanently removed member cannot post to the community",
    postAfterBan.status === 403 && postAfterBan.json?.banned === true,
    `status ${postAfterBan.status}`,
  );

  // Admin moderation: delete the removed member's post
  if (memberPostId) {
    const delPost = await request(`/api/admin/community?id=${memberPostId}`, { method: "DELETE", jar: adminJar });
    check("Admin can delete a community post", delPost.status === 200, `status ${delPost.status}`);
  }
  if (updateId) {
    const delUpdate = await request(`/api/admin/community?id=${updateId}`, { method: "DELETE", jar: adminJar });
    check("Admin can delete an official update", delUpdate.status === 200, `status ${delUpdate.status}`);
  }

  // Admin geo checker tool
  const geoNg = await request("/api/admin/geo-check?country=NG", { jar: adminJar });
  check("Admin geo checker flags Nigeria as blocked", geoNg.json?.blocked === true, `status ${geoNg.status}`);
  const geoUs = await request("/api/admin/geo-check?country=US", { jar: adminJar });
  check("Admin geo checker allows the United States", geoUs.json?.blocked === false, `status ${geoUs.status}`);

  // Settings control
  const settings = await request("/api/admin/settings", { jar: adminJar });
  check("Admin can read site settings", settings.status === 200 && Boolean(settings.json?.settings), `status ${settings.status}`);
}

/* ------------------------------------------------------------------ */
async function main() {
  console.log(`\nAurelia smoke test against ${BASE_URL}\n`);
  try {
    await testPublicPages();
    await testGeoRestriction();
    const { memberJar, postId } = await testCommunityFlow();
    await testAdminControls(memberJar, postId);
  } catch (err) {
    record("Smoke test run completed without exceptions", false, String(err?.stack || err));
  }

  const failed = results.filter((r) => !r.passed);
  const passed = results.length - failed.length;
  const summary = [
    `Aurelia smoke test report`,
    `Base URL: ${BASE_URL}`,
    `Run: ${new Date().toISOString()}`,
    `Passed: ${passed}/${results.length}`,
    "",
    ...results.map((r) => `${r.passed ? "PASS" : "FAIL"} | ${r.name}${r.detail ? ` | ${r.detail}` : ""}`),
  ].join("\n");

  fs.writeFileSync(REPORT_FILE, summary, "utf8");
  console.log(`\n${passed}/${results.length} checks passed. Report written to ${REPORT_FILE}`);
  if (failed.length > 0) {
    console.log("Failed checks:");
    for (const f of failed) console.log(` - ${f.name}: ${f.detail}`);
    process.exitCode = 1;
  } else {
    process.exitCode = 0;
  }
}

main();
