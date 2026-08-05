import assert from "node:assert/strict";
import test from "node:test";

import {
  DEVICE_PROFILES,
  cssPixelsPerInchFromDiagonal,
  cssPixelsPerInchFromProfile,
  detectPlatform,
  matchDeviceProfiles,
  normalizeDimensions,
  outputPpiFromCard,
  outputPpiFromDiagonal,
  profilePpi,
  rulerTicks,
  screenSignature,
  validatePersistedSettings,
} from "../app.mjs";

test("normalizes screen orientation", () => {
  assert.deepEqual(normalizeDimensions(1920, 1080), { short: 1080, long: 1920 });
  assert.deepEqual(normalizeDimensions(1080, 1920), { short: 1080, long: 1920 });
});

test("derives display and CSS pixel density", () => {
  const macBook = DEVICE_PROFILES.find(({ id }) => id === "macbook-pro-14");
  assert.ok(Math.abs(profilePpi(macBook) - 254) < 1);
  assert.ok(Math.abs(cssPixelsPerInchFromProfile(macBook, 2) - 127) < 0.5);

  const outputPpi = outputPpiFromDiagonal(3840, 2160, 27);
  assert.ok(Math.abs(outputPpi - 163.18) < 0.01);
  assert.ok(Math.abs(cssPixelsPerInchFromDiagonal(3840, 2160, 27, 1.5) - 108.79) < 0.01);
});

test("converts a matched bank card to output PPI", () => {
  const cardWidthInches = 85.6 / 25.4;
  const outputPpi = outputPpiFromCard(360, cardWidthInches, 2);
  assert.ok(Math.abs(outputPpi - 213.64) < 0.01);
});

test("detects platforms including iPad desktop mode", () => {
  assert.equal(detectPlatform("Mozilla Android", "Linux", 5), "android");
  assert.equal(detectPlatform("Mozilla", "MacIntel", 5), "ios");
  assert.equal(detectPlatform("Mozilla", "MacIntel", 0), "mac");
  assert.equal(detectPlatform("Mozilla Windows NT", "Win32", 0), "windows");
});

test("matches unique devices and uses model hints to resolve shared resolutions", () => {
  const macMatch = matchDeviceProfiles(DEVICE_PROFILES, {
    nativeWidth: 3024,
    nativeHeight: 1964,
    platform: "mac",
  });
  assert.equal(macMatch.kind, "unique");
  assert.equal(macMatch.profile.id, "macbook-pro-14");

  const samsungMatch = matchDeviceProfiles(DEVICE_PROFILES, {
    nativeWidth: 1080,
    nativeHeight: 2340,
    platform: "android",
    userAgent: "Mozilla/5.0 (Linux; Android 14; SM-S921B)",
  });
  assert.equal(samsungMatch.kind, "unique");
  assert.equal(samsungMatch.profile.id, "galaxy-s24");
});

test("flags physically different displays with the same resolution as ambiguous", () => {
  const match = matchDeviceProfiles(DEVICE_PROFILES, {
    nativeWidth: 1080,
    nativeHeight: 2340,
    platform: "android",
  });
  assert.equal(match.kind, "ambiguous");
  assert.deepEqual(match.matches.map(({ id }) => id), ["galaxy-s23", "galaxy-s24"]);
});

test("creates rotation-independent display signatures", () => {
  assert.equal(
    screenSignature({ nativeWidth: 1179, nativeHeight: 2556, platform: "ios" }),
    screenSignature({ nativeWidth: 2556, nativeHeight: 1179, platform: "ios" }),
  );
});

test("rejects invalid or obsolete persisted settings", () => {
  assert.deepEqual(validatePersistedSettings({ version: 0, displays: { bad: {} } }), { version: 1, displays: {} });
  assert.deepEqual(
    validatePersistedSettings({
      version: 1,
      displays: {
        good: { mode: "diagonal", diagonalInches: 27 },
        tooSmall: { mode: "diagonal", diagonalInches: 2 },
        badCalibration: { mode: "calibrated", outputPpi: -1 },
      },
    }),
    { version: 1, displays: { good: { mode: "diagonal", diagonalInches: 27 } } },
  );
});

test("places imperial and metric ticks at physical intervals", () => {
  const ticks = rulerTicks(500, 100);
  assert.equal(ticks.imperial[16].x, 100);
  assert.equal(ticks.imperial[16].major, true);
  assert.ok(Math.abs(ticks.metric[10].x - 100 / 2.54) < 1e-10);
  assert.equal(ticks.metric[10].major, true);
});
