import { readFileSync, existsSync } from "node:fs";
import { test } from "node:test";
import assert from "node:assert/strict";

const pages = {
  "https://papilisle.com/wayledger/": "docs/index.html",
  "https://papilisle.com/wayledger/privacy/": "docs/privacy/index.html",
};
const read = (file) => readFileSync(file, "utf8");
const home = read("docs/index.html");
const policy = read("docs/privacy/index.html");

test("assets and links resolve under the project path", () => {
  for (const [base, file] of Object.entries(pages)) {
    for (const [, target] of read(file).matchAll(/(?:src|href)="([^"]+)"/g)) {
      if (/^(https:|mailto:|\?)/.test(target)) continue;
      if (/^\/\?lang=(en|zh)$/.test(target)) continue;
      const url = new URL(target, base);
      assert.ok(url.pathname.startsWith("/wayledger/"), file + ": " + target);
      let path = "docs/" + url.pathname.slice("/wayledger/".length);
      if (path.endsWith("/")) path += "index.html";
      assert.ok(existsSync(path), file + ": " + target);
      if (url.hash) assert.ok(read(path).includes('id="' + url.hash.slice(1) + '"'), file + ": " + target);
    }
  }
});

test("both pages have both languages, a switch and the shared theme", () => {
  for (const html of [home, policy]) {
    for (const lang of ["en", "zh"]) assert.ok(html.includes('href="?lang=' + lang + '"'));
    assert.match(html, /papilisle\.theme/);
    assert.match(html, /<button[^>]+id="theme"/);
    assert.match(html, /深色模式/);
    assert.match(html, /Dark mode/);
  }
  assert.match(policy, /<article lang="en"/);
  assert.match(policy, /<article lang="zh"/);
});

test("the homepage links to the policy, support and terms", () => {
  assert.match(home, /href="privacy\/"/);
  assert.match(home, /href="mailto:papilisle@gmail\.com"/);
  assert.match(home, /href="https:\/\/github\.com\/papilisle\/wayledger\/issues"/);
  assert.match(home, /stdeula/);
});

const [en, zh] = policy.split('<article lang="zh"');

test("the policy states that no data is collected and names what leaves the device", () => {
  assert.match(en, /doesn’t collect any data/);
  assert.match(zh, /不收集任何数据/);
  for (const text of [en, zh]) {
    assert.match(text, /api\.frankfurter\.dev/);
    assert.match(text, /iCloud/);
    assert.match(text, /GPS/);
  }
});

test("both languages explain destination forecasts and state-level weather alerts", () => {
  for (const text of [en, zh]) {
    for (const host of ["api.met.no", "api.weather.gov", "mapservices.weather.noaa.gov"]) {
      assert.ok(text.includes(host), host);
    }
  }
  assert.match(en, /destination.*10 km/);
  assert.match(zh, /目的地.*10 公里/);
  assert.match(en, /state code.*current state/);
  assert.match(zh, /州代码.*当前所在的州/);
  assert.match(en, /on your device.*location and dates/);
  assert.match(zh, /在本机.*地点和日期/);
  assert.match(en, /no device coordinates, trip dates or user identifiers/);
  assert.match(zh, /不含设备坐标、行程日期或用户标识/);
});

test("the policy lists the three Pro products with subscription terms", () => {
  for (const text of [en, zh]) {
    for (const price of ["US$0.99", "US$6.99", "US$19.99"]) assert.ok(text.includes(price), price);
    assert.match(text, /stdeula/);
    assert.match(text, /24/);
    assert.match(text, /7/);
  }
  assert.match(en, /renew automatically/);
  assert.match(en, /Restore Purchases/);
  assert.match(zh, /自动续订/);
  assert.match(zh, /恢复购买/);
});

test("the policy gives a contact address and an update date", () => {
  for (const text of [en, zh]) assert.match(text, /mailto:papilisle@gmail\.com/);
  assert.match(en, /Updated [A-Z][a-z]+ \d+, 20\d\d/);
  assert.match(zh, /更新于 20\d\d 年 \d+ 月 \d+ 日/);
});

const screens = ["timeline", "trip", "receipts", "folio", "insights", "rules", "export"];

test("each feature screenshot exists in both languages", () => {
  for (const screen of screens) {
    for (const lang of ["en", "zh"]) {
      const url = "assets/screens/" + lang + "-" + screen + ".webp";
      assert.ok(home.includes('href="' + url + '"'), url);
      const file = readFileSync("docs/" + url);
      assert.equal(file.toString("ascii", 8, 12), "WEBP");
      assert.ok(file.length < 300000, url);
    }
  }
});

test("advanced tools are described without plan names or prices", () => {
  assert.equal(home.match(/\bPro\b|US\$|免费版|付费/g), null);
});
