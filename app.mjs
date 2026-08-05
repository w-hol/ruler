const STORAGE_KEY = "screen-ruler.settings.v1";
const STORAGE_VERSION = 1;
const CARD_WIDTH_INCHES = 85.6 / 25.4;
const CARD_HEIGHT_INCHES = 53.98 / 25.4;
const GENERIC_DIAGONALS = [6.1, 6.7, 8.3, 10.9, 11, 12.9, 13.3, 14, 15.6, 16, 21.5, 24, 27, 32];

export const DEVICE_PROFILES = [
  profile("iphone-se", "iPhone SE (2nd / 3rd generation)", "Phone", 750, 1334, 4.68, ["iPhone SE"], ["ios"]),
  profile("iphone-mini", "iPhone 12 / 13 mini", "Phone", 1080, 2340, 5.41, ["iPhone mini"], ["ios"]),
  profile("iphone-12-14", "iPhone 12 / 13 / 14", "Phone", 1170, 2532, 6.07, ["iPhone 12", "iPhone 13", "iPhone 14"], ["ios"]),
  profile("iphone-12-14-large", "iPhone 12 / 13 Pro Max, 14 Plus", "Phone", 1284, 2778, 6.68, ["iPhone Pro Max", "iPhone Plus"], ["ios"]),
  profile("iphone-14pro-16", "iPhone 14 Pro, 15 / 15 Pro, 16", "Phone", 1179, 2556, 6.12, ["iPhone 15", "iPhone 16"], ["ios"]),
  profile("iphone-14pro-large", "iPhone 14 Pro Max, 15 Plus / Pro Max, 16 Plus", "Phone", 1290, 2796, 6.69, ["iPhone 15 Plus", "iPhone 16 Plus"], ["ios"]),
  profile("iphone-16-pro", "iPhone 16 Pro", "Phone", 1206, 2622, 6.27, ["iPhone 16 Pro"], ["ios"]),
  profile("iphone-16-pro-max", "iPhone 16 Pro Max", "Phone", 1320, 2868, 6.86, ["iPhone 16 Pro Max"], ["ios"]),
  profile("ipad-mini", "iPad mini (6th / 7th generation)", "Tablet", 1488, 2266, 8.34, ["iPad mini"], ["ios"]),
  profile("ipad-9", "iPad (9th generation)", "Tablet", 1620, 2160, 10.23, ["iPad 9"], ["ios"]),
  profile("ipad-10-air", "iPad 10 / A16, iPad Air 11-inch", "Tablet", 1640, 2360, 10.86, ["iPad 10", "iPad A16", "iPad Air"], ["ios"]),
  profile("ipad-pro-11", "iPad Pro 11-inch (2018–2022)", "Tablet", 1668, 2388, 11, ["iPad Pro"], ["ios"]),
  profile("ipad-pro-11-m4", "iPad Pro 11-inch (M4)", "Tablet", 1668, 2420, 11.12, ["iPad Pro M4"], ["ios"]),
  profile("ipad-air13-pro129", "iPad Air 13-inch / iPad Pro 12.9-inch", "Tablet", 2048, 2732, 12.9, ["iPad Air 13", "iPad Pro 12.9"], ["ios"]),
  profile("ipad-pro-13-m4", "iPad Pro 13-inch (M4)", "Tablet", 2064, 2752, 13.03, ["iPad Pro M4"], ["ios"]),
  profile("macbook-air-13", "MacBook Air 13.6-inch", "Laptop", 1664, 2560, 13.58, ["MacBook Air"], ["mac"]),
  profile("macbook-air-15", "MacBook Air 15.3-inch", "Laptop", 1864, 2880, 15.31, ["MacBook Air"], ["mac"]),
  profile("macbook-pro-13", "MacBook Pro 13.3-inch", "Laptop", 1600, 2560, 13.26, ["MacBook Pro"], ["mac"]),
  profile("macbook-pro-14", "MacBook Pro 14.2-inch", "Laptop", 1964, 3024, 14.16, ["MacBook Pro"], ["mac"]),
  profile("macbook-pro-16", "MacBook Pro 16.2-inch", "Laptop", 2234, 3456, 16.2, ["MacBook Pro"], ["mac"]),
  profile("galaxy-s23", "Samsung Galaxy S23", "Phone", 1080, 2340, 6.06, ["Galaxy S23"], ["android"], ["SM-S911"]),
  profile("galaxy-s24", "Samsung Galaxy S24", "Phone", 1080, 2340, 6.2, ["Galaxy S24"], ["android"], ["SM-S921"]),
  profile("galaxy-s24-plus", "Samsung Galaxy S24+", "Phone", 1440, 3120, 6.7, ["Galaxy S24+"], ["android"], ["SM-S926"]),
  profile("galaxy-s24-ultra", "Samsung Galaxy S24 Ultra", "Phone", 1440, 3120, 6.8, ["Galaxy S24 Ultra"], ["android"], ["SM-S928"]),
  profile("galaxy-tab-s9", "Samsung Galaxy Tab S9", "Tablet", 1600, 2560, 11, ["Galaxy Tab S9"], ["android"], ["SM-X710", "SM-X716"]),
  profile("galaxy-tab-s9-plus", "Samsung Galaxy Tab S9+", "Tablet", 1752, 2800, 12.4, ["Galaxy Tab S9+"], ["android"], ["SM-X810", "SM-X816"]),
  profile("galaxy-tab-s9-ultra", "Samsung Galaxy Tab S9 Ultra", "Tablet", 1848, 2960, 14.6, ["Galaxy Tab S9 Ultra"], ["android"], ["SM-X910", "SM-X916"]),
  profile("pixel-8", "Google Pixel 8", "Phone", 1080, 2400, 6.2, ["Pixel 8"], ["android"], ["Pixel 8"]),
  profile("pixel-8-pro", "Google Pixel 8 Pro", "Phone", 1344, 2992, 6.7, ["Pixel 8 Pro"], ["android"], ["Pixel 8 Pro"]),
  profile("pixel-9-pro", "Google Pixel 9 Pro", "Phone", 1280, 2856, 6.34, ["Pixel 9 Pro"], ["android"], ["Pixel 9 Pro"]),
  profile("pixel-9-pro-xl", "Google Pixel 9 Pro XL", "Phone", 1344, 2992, 6.73, ["Pixel 9 Pro XL"], ["android"], ["Pixel 9 Pro XL"]),
  profile("surface-laptop-13", "Microsoft Surface Laptop 13.5-inch", "Laptop", 1504, 2256, 13.5, ["Surface Laptop"], ["windows"]),
  profile("surface-laptop-138", "Microsoft Surface Laptop 13.8-inch", "Laptop", 1536, 2304, 13.8, ["Surface Laptop 7"], ["windows"]),
  profile("surface-laptop-15", "Microsoft Surface Laptop 15-inch", "Laptop", 1664, 2496, 15, ["Surface Laptop"], ["windows"]),
  profile("surface-pro-13", "Microsoft Surface Pro 13-inch", "Tablet", 1920, 2880, 13, ["Surface Pro"], ["windows"]),
];

function profile(id, label, category, widthPx, heightPx, diagonalInches, aliases, platformHints, modelHints = []) {
  return { id, label, category, widthPx, heightPx, diagonalInches, aliases, platformHints, modelHints };
}

export function normalizeDimensions(width, height) {
  const values = [Number(width), Number(height)].sort((a, b) => a - b);
  return { short: values[0], long: values[1] };
}

export function profilePpi(deviceProfile) {
  return Math.hypot(deviceProfile.widthPx, deviceProfile.heightPx) / deviceProfile.diagonalInches;
}

export function effectivePixelRatio(devicePixelRatio = 1, visualScale = 1) {
  return Math.max(0.1, Number(devicePixelRatio) || 1) * Math.max(0.1, Number(visualScale) || 1);
}

export function cssPixelsPerInchFromProfile(deviceProfile, devicePixelRatio = 1, visualScale = 1) {
  return profilePpi(deviceProfile) / effectivePixelRatio(devicePixelRatio, visualScale);
}

export function outputPpiFromDiagonal(nativeWidth, nativeHeight, diagonalInches) {
  if (!Number.isFinite(diagonalInches) || diagonalInches <= 0) return null;
  return Math.hypot(nativeWidth, nativeHeight) / diagonalInches;
}

export function cssPixelsPerInchFromDiagonal(
  nativeWidth,
  nativeHeight,
  diagonalInches,
  devicePixelRatio = 1,
  visualScale = 1,
) {
  const outputPpi = outputPpiFromDiagonal(nativeWidth, nativeHeight, diagonalInches);
  return outputPpi ? outputPpi / effectivePixelRatio(devicePixelRatio, visualScale) : null;
}

export function outputPpiFromCard(renderedCssWidth, referenceWidthInches, devicePixelRatio = 1, visualScale = 1) {
  if (renderedCssWidth <= 0 || referenceWidthInches <= 0) return null;
  return (renderedCssWidth / referenceWidthInches) * effectivePixelRatio(devicePixelRatio, visualScale);
}

export function detectPlatform(userAgent = "", navigatorPlatform = "", maxTouchPoints = 0) {
  const text = `${userAgent} ${navigatorPlatform}`;
  if (/Android/i.test(text)) return "android";
  if (/iPhone|iPad|iPod/i.test(text) || (/Mac/i.test(navigatorPlatform) && maxTouchPoints > 1)) return "ios";
  if (/Mac/i.test(text)) return "mac";
  if (/Windows/i.test(text)) return "windows";
  return "unknown";
}

export function matchDeviceProfiles(
  profiles,
  { nativeWidth, nativeHeight, platform = "unknown", userAgent = "" },
  tolerance = 0.015,
) {
  const observed = normalizeDimensions(nativeWidth, nativeHeight);
  let matches = profiles.filter((candidate) => {
    if (platform !== "unknown" && !candidate.platformHints.includes(platform)) return false;
    const dimensions = normalizeDimensions(candidate.widthPx, candidate.heightPx);
    return (
      Math.abs(dimensions.short - observed.short) / dimensions.short <= tolerance &&
      Math.abs(dimensions.long - observed.long) / dimensions.long <= tolerance
    );
  });

  const modelMatches = matches.filter((candidate) =>
    candidate.modelHints.some((hint) => userAgent.toLowerCase().includes(hint.toLowerCase())),
  );
  if (modelMatches.length) matches = modelMatches;

  if (!matches.length) return { kind: "none", matches: [] };
  if (matches.length === 1) return { kind: "unique", profile: matches[0], matches };

  const ppis = matches.map(profilePpi);
  const ppiSpread = (Math.max(...ppis) - Math.min(...ppis)) / Math.min(...ppis);
  if (ppiSpread <= 0.01) return { kind: "equivalent", profile: matches[0], matches };
  return { kind: "ambiguous", matches };
}

export function screenSignature({ nativeWidth, nativeHeight, platform = "unknown" }) {
  const dimensions = normalizeDimensions(Math.round(nativeWidth), Math.round(nativeHeight));
  return `${platform}:${dimensions.short}x${dimensions.long}`;
}

export function validatePersistedSettings(value) {
  if (!value || value.version !== STORAGE_VERSION || typeof value.displays !== "object" || !value.displays) {
    return { version: STORAGE_VERSION, displays: {} };
  }

  const displays = {};
  for (const [signature, setting] of Object.entries(value.displays)) {
    if (!setting || !["profile", "diagonal", "calibrated"].includes(setting.mode)) continue;
    if (setting.mode === "profile" && typeof setting.profileId !== "string") continue;
    if (setting.mode === "diagonal" && !(setting.diagonalInches >= 3 && setting.diagonalInches <= 100)) continue;
    if (setting.mode === "calibrated" && !(setting.outputPpi > 20 && setting.outputPpi < 2000)) continue;
    displays[signature] = setting;
  }
  return { version: STORAGE_VERSION, displays };
}

export function rulerTicks(widthCssPx, cssPixelsPerInch) {
  if (!(widthCssPx > 0) || !(cssPixelsPerInch > 0)) return { imperial: [], metric: [] };
  return {
    imperial: makeTicks(widthCssPx, cssPixelsPerInch / 16, 16),
    metric: makeTicks(widthCssPx, cssPixelsPerInch / 25.4, 10),
  };
}

function makeTicks(width, step, majorEvery) {
  const count = Math.floor(width / step);
  return Array.from({ length: count + 1 }, (_, index) => ({
    index,
    x: index * step,
    major: index % majorEvery === 0,
  }));
}

function currentScreen() {
  const cssWidth = window.screen?.width || window.innerWidth;
  const cssHeight = window.screen?.height || window.innerHeight;
  const dpr = window.devicePixelRatio || 1;
  const platform = detectPlatform(navigator.userAgent, navigator.platform, navigator.maxTouchPoints);
  return {
    cssWidth,
    cssHeight,
    dpr,
    visualScale: window.visualViewport?.scale || 1,
    nativeWidth: Math.round(cssWidth * dpr),
    nativeHeight: Math.round(cssHeight * dpr),
    platform,
    userAgent: navigator.userAgent,
  };
}

function loadSettings() {
  try {
    return validatePersistedSettings(JSON.parse(localStorage.getItem(STORAGE_KEY)));
  } catch {
    return { version: STORAGE_VERSION, displays: {} };
  }
}

function saveSettings(settings) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
  } catch {
    // The ruler still works when storage is disabled.
  }
}

function resolveScale(screen, savedSetting) {
  const ratio = effectivePixelRatio(screen.dpr, screen.visualScale);
  if (savedSetting?.mode === "profile") {
    const selectedProfile = DEVICE_PROFILES.find((candidate) => candidate.id === savedSetting.profileId);
    if (selectedProfile) {
      return {
        status: "Selected",
        label: selectedProfile.label,
        cssPpi: profilePpi(selectedProfile) / ratio,
        outputPpi: profilePpi(selectedProfile),
        selectedValue: `profile:${selectedProfile.id}`,
      };
    }
  }

  if (savedSetting?.mode === "diagonal") {
    const outputPpi = outputPpiFromDiagonal(screen.nativeWidth, screen.nativeHeight, savedSetting.diagonalInches);
    if (outputPpi) {
      return {
        status: "Selected",
        label: `${formatDiagonal(savedSetting.diagonalInches)}-inch display`,
        cssPpi: outputPpi / ratio,
        outputPpi,
        selectedValue: GENERIC_DIAGONALS.includes(savedSetting.diagonalInches)
          ? `diagonal:${savedSetting.diagonalInches}`
          : "",
      };
    }
  }

  if (savedSetting?.mode === "calibrated") {
    return {
      status: "Calibrated",
      label: savedSetting.label || "Bank-card calibration",
      cssPpi: savedSetting.outputPpi / ratio,
      outputPpi: savedSetting.outputPpi,
      selectedValue: "",
    };
  }

  const detection = matchDeviceProfiles(DEVICE_PROFILES, screen);
  if (detection.kind === "unique" || detection.kind === "equivalent") {
    const detectedProfile = detection.profile;
    const label = detection.kind === "equivalent"
      ? `${detectedProfile.label} or equivalent`
      : detectedProfile.label;
    return {
      status: "Estimated",
      label,
      cssPpi: profilePpi(detectedProfile) / ratio,
      outputPpi: profilePpi(detectedProfile),
      selectedValue: `profile:${detectedProfile.id}`,
    };
  }

  return {
    status: "Needs setup",
    label: detection.kind === "ambiguous" ? `${detection.matches.length} possible displays` : "Unknown display",
    cssPpi: 96 / Math.max(0.1, screen.visualScale),
    outputPpi: null,
    selectedValue: "",
  };
}

function formatDiagonal(value) {
  return Number.isInteger(value) ? String(value) : Number(value).toFixed(1).replace(/\.0$/, "");
}

function populateDisplayChoices(select) {
  for (const category of ["Phone", "Tablet", "Laptop"]) {
    const group = document.createElement("optgroup");
    group.label = `${category}s`;
    for (const deviceProfile of DEVICE_PROFILES.filter((candidate) => candidate.category === category)) {
      const option = document.createElement("option");
      option.value = `profile:${deviceProfile.id}`;
      option.textContent = `${deviceProfile.label} — ${formatDiagonal(deviceProfile.diagonalInches)}″`;
      group.append(option);
    }
    select.append(group);
  }

  const genericGroup = document.createElement("optgroup");
  genericGroup.label = "Other display sizes";
  for (const diagonal of GENERIC_DIAGONALS) {
    const option = document.createElement("option");
    option.value = `diagonal:${diagonal}`;
    option.textContent = `${formatDiagonal(diagonal)}-inch display`;
    genericGroup.append(option);
  }
  select.append(genericGroup);
}

function drawRuler(canvas, cssPpi) {
  const width = canvas.clientWidth;
  const height = canvas.clientHeight;
  const backingRatio = window.devicePixelRatio || 1;
  canvas.width = Math.max(1, Math.round(width * backingRatio));
  canvas.height = Math.max(1, Math.round(height * backingRatio));

  const context = canvas.getContext("2d");
  const colors = getComputedStyle(canvas);
  const paper = colors.getPropertyValue("--paper").trim();
  const ink = colors.getPropertyValue("--ruler-ink").trim();
  const muted = colors.getPropertyValue("--muted").trim();
  context.setTransform(backingRatio, 0, 0, backingRatio, 0, 0);
  context.clearRect(0, 0, width, height);
  context.fillStyle = paper;
  context.fillRect(0, 0, width, height);
  context.strokeStyle = ink;
  context.fillStyle = ink;
  context.lineWidth = 1;
  context.font = "600 12px ui-sans-serif, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif";

  const upperBaseline = 91.5;
  const lowerBaseline = 98.5;
  context.beginPath();
  context.moveTo(0, upperBaseline);
  context.lineTo(width, upperBaseline);
  context.moveTo(0, lowerBaseline);
  context.lineTo(width, lowerBaseline);
  context.stroke();

  const ticks = rulerTicks(width, cssPpi);
  for (const tick of ticks.imperial) {
    const subdivision = tick.index % 16;
    const tickHeight = subdivision === 0 ? 48 : subdivision % 8 === 0 ? 38 : subdivision % 4 === 0 ? 30 : subdivision % 2 === 0 ? 22 : 14;
    const x = Math.round(tick.x) + 0.5;
    context.beginPath();
    context.moveTo(x, upperBaseline);
    context.lineTo(x, upperBaseline - tickHeight);
    context.stroke();
    if (tick.major) {
      context.textAlign = tick.index === 0 ? "left" : "center";
      context.fillText(String(tick.index / 16), tick.index === 0 ? 3 : tick.x, 28);
    }
  }

  for (const tick of ticks.metric) {
    const subdivision = tick.index % 10;
    const tickHeight = subdivision === 0 ? 48 : subdivision === 5 ? 32 : 17;
    const x = Math.round(tick.x) + 0.5;
    context.beginPath();
    context.moveTo(x, lowerBaseline);
    context.lineTo(x, lowerBaseline + tickHeight);
    context.stroke();
    if (tick.major) {
      context.textAlign = tick.index === 0 ? "left" : "center";
      context.fillText(String(tick.index / 10), tick.index === 0 ? 3 : tick.x, 169);
    }
  }

  context.fillStyle = muted;
  context.font = "700 10px ui-sans-serif, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif";
  context.textAlign = "right";
  context.fillText("INCHES", width - 9, 19);
  context.fillText("CENTIMETRES", width - 9, 181);
}

function startApp() {
  const canvas = document.querySelector("#ruler");
  const statusBadge = document.querySelector("#status-badge");
  const displayLabel = document.querySelector("#display-label");
  const summary = document.querySelector("#ruler-summary");
  const dialog = document.querySelector("#settings-dialog");
  const displayChoice = document.querySelector("#display-choice");
  const customDiagonal = document.querySelector("#custom-diagonal");
  const customError = document.querySelector("#custom-error");
  const cardScale = document.querySelector("#card-scale");
  const cardOutline = document.querySelector("#card-outline");
  const cardStage = document.querySelector("#card-stage");
  const cardInstruction = document.querySelector("#card-instruction");

  populateDisplayChoices(displayChoice);
  let settings = loadSettings();
  let screen = currentScreen();
  let signature = screenSignature(screen);
  let current = resolveScale(screen, settings.displays[signature]);
  let cardReferenceInches = CARD_WIDTH_INCHES;

  function render() {
    drawRuler(canvas, current.cssPpi);
    statusBadge.textContent = current.status;
    statusBadge.className = `status status--${current.status.toLowerCase().split(" ")[0]}`;
    displayLabel.textContent = current.label;
    displayChoice.value = current.selectedValue;

    const inchesShown = canvas.clientWidth / current.cssPpi;
    const centimetresShown = inchesShown * 2.54;
    const trustMessage = current.status === "Needs setup" ? " Nominal browser scale only—choose a display before measuring." : "";
    summary.textContent = `${inchesShown.toFixed(1)} inches / ${centimetresShown.toFixed(1)} cm visible.${trustMessage}`;
    canvas.setAttribute(
      "aria-label",
      `Horizontal ruler for ${current.label}. ${inchesShown.toFixed(1)} inches and ${centimetresShown.toFixed(1)} centimetres are visible.`,
    );
  }

  function persist(setting) {
    settings.displays[signature] = setting;
    saveSettings(settings);
    current = resolveScale(screen, setting);
    render();
    updateCard();
  }

  function refreshScreen() {
    const nextScreen = currentScreen();
    const nextSignature = screenSignature(nextScreen);
    screen = nextScreen;
    if (nextSignature !== signature) {
      signature = nextSignature;
      settings = loadSettings();
    }
    current = resolveScale(screen, settings.displays[signature]);
    render();
    if (dialog.open) updateCard();
  }

  function updateCard() {
    const multiplier = Number(cardScale.value) / 100;
    const longEdgeCss = current.cssPpi * CARD_WIDTH_INCHES * multiplier;
    const availableWidth = Math.max(180, Math.min(cardStage.clientWidth - 32, 540));
    const portrait = longEdgeCss > availableWidth;
    cardReferenceInches = portrait ? CARD_HEIGHT_INCHES : CARD_WIDTH_INCHES;
    const cardWidth = current.cssPpi * cardReferenceInches * multiplier;
    const cardHeight = cardWidth * (portrait ? CARD_WIDTH_INCHES / CARD_HEIGHT_INCHES : CARD_HEIGHT_INCHES / CARD_WIDTH_INCHES);
    cardOutline.style.width = `${cardWidth}px`;
    cardOutline.style.height = `${cardHeight}px`;
    cardInstruction.textContent = portrait
      ? "Turn the real card upright, then adjust until the outline matches its short edge and height."
      : "Hold a real bank card against the screen, then adjust until all four edges match the outline.";
  }

  document.querySelector("#change-device").addEventListener("click", () => {
    cardScale.value = "100";
    customError.textContent = "";
    dialog.showModal();
    requestAnimationFrame(updateCard);
  });

  displayChoice.addEventListener("change", () => {
    const [mode, value] = displayChoice.value.split(":");
    if (mode === "profile") persist({ mode, profileId: value });
    if (mode === "diagonal") persist({ mode, diagonalInches: Number(value) });
  });

  document.querySelector("#apply-custom").addEventListener("click", () => {
    const diagonalInches = Number(customDiagonal.value);
    if (!(diagonalInches >= 3 && diagonalInches <= 100)) {
      customError.textContent = "Enter a diagonal from 3 to 100 inches.";
      customDiagonal.focus();
      return;
    }
    customError.textContent = "";
    persist({ mode: "diagonal", diagonalInches });
  });

  customDiagonal.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      document.querySelector("#apply-custom").click();
    }
  });

  cardScale.addEventListener("input", updateCard);
  document.querySelector("#reset-card").addEventListener("click", () => {
    cardScale.value = "100";
    updateCard();
  });
  document.querySelector("#apply-card").addEventListener("click", () => {
    const outputPpi = outputPpiFromCard(
      cardOutline.getBoundingClientRect().width,
      cardReferenceInches,
      screen.dpr,
      screen.visualScale,
    );
    if (!outputPpi) return;
    const baseLabel = current.status === "Needs setup" ? "Bank-card calibration" : `${current.label}, card adjusted`;
    cardScale.value = "100";
    persist({ mode: "calibrated", outputPpi, label: baseLabel });
  });

  document.querySelector("#reset-auto").addEventListener("click", () => {
    delete settings.displays[signature];
    saveSettings(settings);
    current = resolveScale(screen);
    customDiagonal.value = "";
    cardScale.value = "100";
    render();
    updateCard();
  });

  let pendingFrame = 0;
  const scheduleRefresh = () => {
    cancelAnimationFrame(pendingFrame);
    pendingFrame = requestAnimationFrame(refreshScreen);
  };
  window.addEventListener("resize", scheduleRefresh);
  window.addEventListener("orientationchange", scheduleRefresh);
  window.visualViewport?.addEventListener("resize", scheduleRefresh);
  window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", render);

  render();
}

if (typeof document !== "undefined") startApp();
