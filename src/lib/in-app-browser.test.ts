import { describe, test } from "node:test";
import assert from "node:assert/strict";
import { isInAppBrowser } from "./in-app-browser";

describe("isInAppBrowser", () => {
  test("detecta WhatsApp, Facebook/Instagram y TikTok", () => {
    assert.equal(isInAppBrowser("Mozilla/5.0 (iPhone) AppleWebKit Mobile WhatsApp/2.23"), true);
    assert.equal(isInAppBrowser("Mozilla/5.0 (iPhone) [FBAN/FBIOS;FBAV/400.0]"), true);
    assert.equal(isInAppBrowser("Mozilla/5.0 (Linux; Android) musical_ly_2023"), true);
  });
  test("no marca Safari de iOS ni Chrome", () => {
    assert.equal(isInAppBrowser("Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 Version/17.0 Mobile/15E148 Safari/604.1"), false);
    assert.equal(isInAppBrowser("Mozilla/5.0 (Linux; Android 14) Chrome/120.0 Mobile Safari/537.36"), false);
  });
});
