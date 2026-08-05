# Screen Ruler

A dependency-free GitHub Pages ruler that estimates the current display, supports common device and diagonal presets, and can be calibrated against a standard bank card.

## Run and test

Serve the repository root with any static HTTP server, then open `index.html` through that server.

```sh
node --test
```

There is no build step or package install.

## Accuracy

Browsers expose screen dimensions in CSS pixels and may reduce that information for privacy. CSS physical units are also fixed relative to CSS pixels on screens, so automatic device matching remains an estimate. Select the correct device or diagonal, then use the bank-card calibration for the best result. Saved settings stay in the browser and are scoped to the reported display signature.

The calibration outline uses the ISO/IEC 7810 ID-1 dimensions: 85.60 × 53.98 mm. The device catalogue groups models that share display geometry and derives pixel density from manufacturer-published resolution and diagonal measurements.

Specification references:

- [CSS Values and Units](https://www.w3.org/TR/css-values-4/)
- [CSSOM View](https://www.w3.org/TR/cssom-view-1/)
- [ISO/IEC 7810](https://www.iso.org/standard/31432.html)
- [Apple iPhone, iPad, and Mac technical specifications](https://support.apple.com/specs)
- [Samsung Galaxy Tab S9 comparison](https://www.samsung.com/us/support/answer/ANS10003691/)
- [Google Pixel hardware specifications](https://support.google.com/pixelphone/answer/7158570)
- [Microsoft Surface model specifications](https://support.microsoft.com/en-us/surface/models/surface-pro-9-features-and-specs)

## Deploy

GitHub Pages serves the repository root from `main`; no generated output or deployment workflow is required.
