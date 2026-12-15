window.__ModuleLoader__.load({
  id: "@missher/dsh-reasoning-effort",
  factory: (require) => {
    var module = { exports: {} };
    var exports = module.exports;
"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to2, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to2, key) && key !== except)
        __defProp(to2, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to2;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/client/index.tsx
var index_exports = {};
__export(index_exports, {
  apply: () => apply,
  inject: () => inject
});
module.exports = __toCommonJS(index_exports);
var import_react5 = require("react");

// node_modules/.pnpm/border-beam@1.4.1_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/border-beam/dist/index.es.js
var import_jsx_runtime = require("react/jsx-runtime");
var import_react = require("react");
var Ee = {
  sm: {
    borderRadius: 32,
    borderWidth: 1,
    width: 70,
    height: 36
  },
  md: {
    borderRadius: 16,
    borderWidth: 1
  },
  line: {
    borderRadius: 16,
    borderWidth: 1
  },
  "pulse-outside": {
    borderRadius: 16,
    borderWidth: 1
  },
  "pulse-inner": {
    borderRadius: 16,
    borderWidth: 1
  }
};
var pe = {
  sm: {
    dark: {
      strokeOpacity: 0.46,
      innerOpacity: 0.24,
      bloomOpacity: 0.38,
      innerShadow: "rgba(255, 255, 255, 0.3)",
      saturation: 1.2
    },
    light: {
      strokeOpacity: 0.12,
      innerOpacity: 0.3,
      bloomOpacity: 0.16,
      innerShadow: "rgba(0, 0, 0, 0.14)",
      saturation: 1.8
    }
  },
  md: {
    dark: {
      strokeOpacity: 0.26,
      innerOpacity: 0.42,
      bloomOpacity: 0.24,
      innerShadow: "rgba(255, 255, 255, 0.27)",
      saturation: 1.2
    },
    light: {
      strokeOpacity: 0.12,
      innerOpacity: 0.26,
      bloomOpacity: 0.34,
      innerShadow: "rgba(0, 0, 0, 0.14)",
      saturation: 1.5
    }
  },
  line: {
    dark: {
      strokeOpacity: 1.14,
      innerOpacity: 0.7,
      bloomOpacity: 0.8,
      innerShadow: "rgba(255, 255, 255, 0.1)",
      saturation: 1.2
    },
    light: {
      strokeOpacity: 0.16,
      innerOpacity: 0.32,
      bloomOpacity: 0.3,
      innerShadow: "rgba(0, 0, 0, 0.14)",
      saturation: 1.95
    }
  },
  // Pulse Outside — outward-blooming breathe (ported from v5 "Breathe Outside Uncropped" / c6)
  "pulse-outside": {
    dark: {
      strokeOpacity: 0.94,
      innerOpacity: 0.34,
      bloomOpacity: 0.3,
      innerShadow: "transparent",
      saturation: 1.2,
      brightness: 1.9,
      // v5 Card 5 frames the card with a single 1px hairline (its box-shadow at
      // 0.3). Wrapped components here already supply their own ~equivalent 1px
      // border, so the beam must NOT add a second hairline on top or the edge
      // reads brighter than v5. Kept at 0 to match v5's single-hairline look.
      hairlineOpacity: 0
    },
    light: {
      strokeOpacity: 1.96,
      innerOpacity: 1.04,
      bloomOpacity: 0.42,
      innerShadow: "transparent",
      saturation: 0.6,
      brightness: 1.7,
      hairlineOpacity: 0
    }
  },
  // Pulse Inner — contained breathe (ported from v5 "Breathe" / c4)
  "pulse-inner": {
    dark: {
      strokeOpacity: 1.54,
      innerOpacity: 0.44,
      bloomOpacity: 0.66,
      innerShadow: "transparent",
      saturation: 1.2,
      brightness: 0.75
    },
    light: {
      strokeOpacity: 0.32,
      innerOpacity: 0.4,
      bloomOpacity: 0.8,
      innerShadow: "transparent",
      saturation: 0.75,
      brightness: 1.3
    }
  }
};
var vo = {
  dark: { ...pe.md.dark },
  light: { ...pe.md.light }
};
var G = {
  colorful: {
    border: [
      { color: "rgb(255, 50, 100)", pos: "33% -7.4%", size: "70px 40px" },
      { color: "rgb(40, 140, 255)", pos: "12% -5%", size: "60px 35px" },
      { color: "rgb(50, 200, 80)", pos: "2.1% 68.3%", size: "40px 70px" },
      { color: "rgb(30, 185, 170)", pos: "2.1% 68.3%", size: "20px 35px" },
      { color: "rgb(100, 70, 255)", pos: "74.4% 100%", size: "180px 32px" },
      { color: "rgb(40, 140, 255)", pos: "55% 100%", size: "85px 26px" },
      { color: "rgb(255, 120, 40)", pos: "93.9% 0%", size: "74px 32px" },
      { color: "rgb(240, 50, 180)", pos: "100% 27.1%", size: "26px 42px" },
      { color: "rgb(180, 40, 240)", pos: "100% 27.1%", size: "52px 48px" }
    ],
    spike: { primary: "rgb(255, 60, 80)", secondary: "rgba(40, 190, 180, 0.98)" },
    spikeLt: { primary: "rgb(200, 30, 60)", secondary: "rgb(20, 150, 140)" }
  },
  mono: {
    border: [
      { color: "rgb(180, 180, 180)", pos: "33% -7.4%", size: "70px 40px" },
      { color: "rgb(140, 140, 140)", pos: "12% -5%", size: "60px 35px" },
      { color: "rgb(160, 160, 160)", pos: "2.1% 68.3%", size: "40px 70px" },
      { color: "rgb(130, 130, 130)", pos: "2.1% 68.3%", size: "20px 35px" },
      { color: "rgb(170, 170, 170)", pos: "74.4% 100%", size: "180px 32px" },
      { color: "rgb(150, 150, 150)", pos: "55% 100%", size: "85px 26px" },
      { color: "rgb(190, 190, 190)", pos: "93.9% 0%", size: "74px 32px" },
      { color: "rgb(145, 145, 145)", pos: "100% 27.1%", size: "26px 42px" },
      { color: "rgb(165, 165, 165)", pos: "100% 27.1%", size: "52px 48px" }
    ],
    spike: { primary: "rgb(200, 200, 200)", secondary: "rgb(170, 170, 170)" },
    spikeLt: { primary: "rgb(80, 80, 80)", secondary: "rgb(120, 120, 120)" }
  },
  ocean: {
    border: [
      { color: "rgb(100, 80, 220)", pos: "33% -7.4%", size: "70px 40px" },
      { color: "rgb(60, 120, 255)", pos: "12% -5%", size: "60px 35px" },
      { color: "rgb(80, 100, 200)", pos: "2.1% 68.3%", size: "40px 70px" },
      { color: "rgb(50, 140, 220)", pos: "2.1% 68.3%", size: "20px 35px" },
      { color: "rgb(120, 80, 255)", pos: "74.4% 100%", size: "180px 32px" },
      { color: "rgb(70, 130, 255)", pos: "55% 100%", size: "85px 26px" },
      { color: "rgb(140, 100, 240)", pos: "93.9% 0%", size: "74px 32px" },
      { color: "rgb(90, 110, 230)", pos: "100% 27.1%", size: "26px 42px" },
      { color: "rgb(130, 70, 255)", pos: "100% 27.1%", size: "52px 48px" }
    ],
    spike: { primary: "rgb(100, 120, 255)", secondary: "rgba(130, 100, 220, 0.98)" },
    spikeLt: { primary: "rgb(60, 60, 180)", secondary: "rgb(80, 100, 200)" }
  },
  sunset: {
    border: [
      { color: "rgb(255, 80, 50)", pos: "33% -7.4%", size: "70px 40px" },
      { color: "rgb(255, 160, 40)", pos: "12% -5%", size: "60px 35px" },
      { color: "rgb(255, 120, 60)", pos: "2.1% 68.3%", size: "40px 70px" },
      { color: "rgb(255, 200, 50)", pos: "2.1% 68.3%", size: "20px 35px" },
      { color: "rgb(255, 100, 80)", pos: "74.4% 100%", size: "180px 32px" },
      { color: "rgb(255, 180, 60)", pos: "55% 100%", size: "85px 26px" },
      { color: "rgb(255, 60, 60)", pos: "93.9% 0%", size: "74px 32px" },
      { color: "rgb(255, 140, 50)", pos: "100% 27.1%", size: "26px 42px" },
      { color: "rgb(255, 90, 70)", pos: "100% 27.1%", size: "52px 48px" }
    ],
    spike: { primary: "rgb(255, 140, 80)", secondary: "rgba(255, 100, 60, 0.98)" },
    spikeLt: { primary: "rgb(200, 80, 40)", secondary: "rgb(220, 120, 30)" }
  },
  forest: {
    border: [
      { color: "rgb(46, 160, 90)", pos: "33% -7.4%", size: "70px 40px" },
      { color: "rgb(30, 190, 120)", pos: "12% -5%", size: "60px 35px" },
      { color: "rgb(70, 180, 70)", pos: "2.1% 68.3%", size: "40px 70px" },
      { color: "rgb(20, 150, 130)", pos: "2.1% 68.3%", size: "20px 35px" },
      { color: "rgb(90, 200, 80)", pos: "74.4% 100%", size: "180px 32px" },
      { color: "rgb(40, 170, 110)", pos: "55% 100%", size: "85px 26px" },
      { color: "rgb(120, 210, 70)", pos: "93.9% 0%", size: "74px 32px" },
      { color: "rgb(35, 145, 100)", pos: "100% 27.1%", size: "26px 42px" },
      { color: "rgb(60, 195, 140)", pos: "100% 27.1%", size: "52px 48px" }
    ],
    spike: { primary: "rgb(46, 160, 90)", secondary: "rgba(30, 190, 120,, 0.98)" },
    spikeLt: { primary: "rgb(33, 115, 65)", secondary: "rgb(22, 137, 86)" }
  },
  candy: {
    border: [
      { color: "rgb(240, 70, 170)", pos: "33% -7.4%", size: "70px 40px" },
      { color: "rgb(255, 90, 140)", pos: "12% -5%", size: "60px 35px" },
      { color: "rgb(215, 60, 200)", pos: "2.1% 68.3%", size: "40px 70px" },
      { color: "rgb(255, 110, 180)", pos: "2.1% 68.3%", size: "20px 35px" },
      { color: "rgb(200, 80, 240)", pos: "74.4% 100%", size: "180px 32px" },
      { color: "rgb(250, 60, 150)", pos: "55% 100%", size: "85px 26px" },
      { color: "rgb(230, 120, 220)", pos: "93.9% 0%", size: "74px 32px" },
      { color: "rgb(245, 85, 165)", pos: "100% 27.1%", size: "26px 42px" },
      { color: "rgb(210, 70, 230)", pos: "100% 27.1%", size: "52px 48px" }
    ],
    spike: { primary: "rgb(240, 70, 170)", secondary: "rgba(255, 90, 140,, 0.98)" },
    spikeLt: { primary: "rgb(173, 50, 122)", secondary: "rgb(184, 65, 101)" }
  },
  ice: {
    border: [
      { color: "rgb(90, 200, 240)", pos: "33% -7.4%", size: "70px 40px" },
      { color: "rgb(60, 175, 230)", pos: "12% -5%", size: "60px 35px" },
      { color: "rgb(130, 220, 250)", pos: "2.1% 68.3%", size: "40px 70px" },
      { color: "rgb(70, 190, 215)", pos: "2.1% 68.3%", size: "20px 35px" },
      { color: "rgb(110, 210, 255)", pos: "74.4% 100%", size: "180px 32px" },
      { color: "rgb(50, 165, 220)", pos: "55% 100%", size: "85px 26px" },
      { color: "rgb(150, 230, 250)", pos: "93.9% 0%", size: "74px 32px" },
      { color: "rgb(85, 195, 235)", pos: "100% 27.1%", size: "26px 42px" },
      { color: "rgb(65, 180, 245)", pos: "100% 27.1%", size: "52px 48px" }
    ],
    spike: { primary: "rgb(90, 200, 240)", secondary: "rgba(60, 175, 230,, 0.98)" },
    spikeLt: { primary: "rgb(65, 144, 173)", secondary: "rgb(43, 126, 166)" }
  },
  gold: {
    border: [
      { color: "rgb(240, 190, 60)", pos: "33% -7.4%", size: "70px 40px" },
      { color: "rgb(255, 210, 90)", pos: "12% -5%", size: "60px 35px" },
      { color: "rgb(225, 165, 40)", pos: "2.1% 68.3%", size: "40px 70px" },
      { color: "rgb(250, 200, 70)", pos: "2.1% 68.3%", size: "20px 35px" },
      { color: "rgb(255, 225, 120)", pos: "74.4% 100%", size: "180px 32px" },
      { color: "rgb(230, 175, 50)", pos: "55% 100%", size: "85px 26px" },
      { color: "rgb(245, 205, 85)", pos: "93.9% 0%", size: "74px 32px" },
      { color: "rgb(215, 155, 35)", pos: "100% 27.1%", size: "26px 42px" },
      { color: "rgb(255, 215, 100)", pos: "100% 27.1%", size: "52px 48px" }
    ],
    spike: { primary: "rgb(240, 190, 60)", secondary: "rgba(255, 210, 90,, 0.98)" },
    spikeLt: { primary: "rgb(173, 137, 43)", secondary: "rgb(184, 151, 65)" }
  }
};
var Se = {
  colorful: {
    border: [
      { color: "rgb(50, 200, 80)", pos: "2% 68%", size: "9px 18px" },
      { color: "rgb(30, 185, 170)", pos: "2% 68%", size: "4px 8px" },
      { color: "rgb(255, 120, 40)", pos: "72% -3%", size: "59px 9px" },
      { color: "rgb(100, 70, 255)", pos: "74% 100%", size: "42px 7px" },
      { color: "rgb(240, 50, 180)", pos: "100% 27%", size: "10px 17px" },
      { color: "rgb(180, 40, 240)", pos: "100% 27%", size: "10px 18px" },
      { color: "rgb(40, 140, 255)", pos: "100% 27%", size: "5px 10px" },
      { color: "rgb(255, 50, 100)", pos: "100% 27%", size: "11px 12px" }
    ],
    inner: [
      { color: "rgba(50, 200, 80, 0.5)", pos: "2% 68%", size: "9px 18px" },
      { color: "rgba(30, 185, 170, 0.45)", pos: "2% 68%", size: "4px 8px" },
      { color: "rgba(255, 120, 40, 0.35)", pos: "72% -3%", size: "59px 9px" },
      { color: "rgba(100, 70, 255, 0.35)", pos: "74% 100%", size: "42px 7px" },
      { color: "rgba(240, 50, 180, 0.3)", pos: "100% 27%", size: "10px 17px" },
      { color: "rgba(180, 40, 240, 0.4)", pos: "100% 27%", size: "10px 18px" },
      { color: "rgba(40, 140, 255, 0.3)", pos: "100% 27%", size: "5px 10px" },
      { color: "rgba(255, 50, 100, 0.3)", pos: "100% 27%", size: "11px 12px" }
    ]
  },
  mono: {
    border: [
      { color: "rgb(160, 160, 160)", pos: "2% 68%", size: "9px 18px" },
      { color: "rgb(140, 140, 140)", pos: "2% 68%", size: "4px 8px" },
      { color: "rgb(180, 180, 180)", pos: "72% -3%", size: "59px 9px" },
      { color: "rgb(150, 150, 150)", pos: "74% 100%", size: "42px 7px" },
      { color: "rgb(170, 170, 170)", pos: "100% 27%", size: "10px 17px" },
      { color: "rgb(155, 155, 155)", pos: "100% 27%", size: "10px 18px" },
      { color: "rgb(145, 145, 145)", pos: "100% 27%", size: "5px 10px" },
      { color: "rgb(165, 165, 165)", pos: "100% 27%", size: "11px 12px" }
    ],
    inner: [
      { color: "rgba(160, 160, 160, 0.25)", pos: "2% 68%", size: "9px 18px" },
      { color: "rgba(140, 140, 140, 0.22)", pos: "2% 68%", size: "4px 8px" },
      { color: "rgba(180, 180, 180, 0.17)", pos: "72% -3%", size: "59px 9px" },
      { color: "rgba(150, 150, 150, 0.17)", pos: "74% 100%", size: "42px 7px" },
      { color: "rgba(170, 170, 170, 0.15)", pos: "100% 27%", size: "10px 17px" },
      { color: "rgba(155, 155, 155, 0.20)", pos: "100% 27%", size: "10px 18px" },
      { color: "rgba(145, 145, 145, 0.15)", pos: "100% 27%", size: "5px 10px" },
      { color: "rgba(165, 165, 165, 0.15)", pos: "100% 27%", size: "11px 12px" }
    ]
  },
  ocean: {
    border: [
      { color: "rgb(60, 140, 200)", pos: "2% 68%", size: "9px 18px" },
      { color: "rgb(50, 120, 180)", pos: "2% 68%", size: "4px 8px" },
      { color: "rgb(100, 80, 220)", pos: "72% -3%", size: "59px 9px" },
      { color: "rgb(80, 100, 255)", pos: "74% 100%", size: "42px 7px" },
      { color: "rgb(120, 70, 240)", pos: "100% 27%", size: "10px 17px" },
      { color: "rgb(90, 80, 220)", pos: "100% 27%", size: "10px 18px" },
      { color: "rgb(70, 110, 255)", pos: "100% 27%", size: "5px 10px" },
      { color: "rgb(110, 90, 230)", pos: "100% 27%", size: "11px 12px" }
    ],
    inner: [
      { color: "rgba(60, 140, 200, 0.5)", pos: "2% 68%", size: "9px 18px" },
      { color: "rgba(50, 120, 180, 0.45)", pos: "2% 68%", size: "4px 8px" },
      { color: "rgba(100, 80, 220, 0.35)", pos: "72% -3%", size: "59px 9px" },
      { color: "rgba(80, 100, 255, 0.35)", pos: "74% 100%", size: "42px 7px" },
      { color: "rgba(120, 70, 240, 0.3)", pos: "100% 27%", size: "10px 17px" },
      { color: "rgba(90, 80, 220, 0.4)", pos: "100% 27%", size: "10px 18px" },
      { color: "rgba(70, 110, 255, 0.3)", pos: "100% 27%", size: "5px 10px" },
      { color: "rgba(110, 90, 230, 0.3)", pos: "100% 27%", size: "11px 12px" }
    ]
  },
  sunset: {
    border: [
      { color: "rgb(255, 180, 50)", pos: "2% 68%", size: "9px 18px" },
      { color: "rgb(255, 150, 40)", pos: "2% 68%", size: "4px 8px" },
      { color: "rgb(255, 80, 60)", pos: "72% -3%", size: "59px 9px" },
      { color: "rgb(255, 100, 80)", pos: "74% 100%", size: "42px 7px" },
      { color: "rgb(255, 60, 80)", pos: "100% 27%", size: "10px 17px" },
      { color: "rgb(255, 120, 60)", pos: "100% 27%", size: "10px 18px" },
      { color: "rgb(255, 200, 50)", pos: "100% 27%", size: "5px 10px" },
      { color: "rgb(255, 90, 70)", pos: "100% 27%", size: "11px 12px" }
    ],
    inner: [
      { color: "rgba(255, 180, 50, 0.5)", pos: "2% 68%", size: "9px 18px" },
      { color: "rgba(255, 150, 40, 0.45)", pos: "2% 68%", size: "4px 8px" },
      { color: "rgba(255, 80, 60, 0.35)", pos: "72% -3%", size: "59px 9px" },
      { color: "rgba(255, 100, 80, 0.35)", pos: "74% 100%", size: "42px 7px" },
      { color: "rgba(255, 60, 80, 0.3)", pos: "100% 27%", size: "10px 17px" },
      { color: "rgba(255, 120, 60, 0.4)", pos: "100% 27%", size: "10px 18px" },
      { color: "rgba(255, 200, 50, 0.3)", pos: "100% 27%", size: "5px 10px" },
      { color: "rgba(255, 90, 70, 0.3)", pos: "100% 27%", size: "11px 12px" }
    ]
  },
  forest: {
    border: [
      { color: "rgb(46, 160, 90)", pos: "2% 68%", size: "9px 18px" },
      { color: "rgb(30, 190, 120)", pos: "2% 68%", size: "4px 8px" },
      { color: "rgb(70, 180, 70)", pos: "72% -3%", size: "59px 9px" },
      { color: "rgb(20, 150, 130)", pos: "74% 100%", size: "42px 7px" },
      { color: "rgb(90, 200, 80)", pos: "100% 27%", size: "10px 17px" },
      { color: "rgb(40, 170, 110)", pos: "100% 27%", size: "10px 18px" },
      { color: "rgb(120, 210, 70)", pos: "100% 27%", size: "5px 10px" },
      { color: "rgb(35, 145, 100)", pos: "100% 27%", size: "11px 12px" }
    ],
    inner: [
      { color: "rgba(60, 195, 140,, 0.5)", pos: "2% 68%", size: "9px 18px" },
      { color: "rgba(46, 160, 90,, 0.45)", pos: "2% 68%", size: "4px 8px" },
      { color: "rgba(30, 190, 120,, 0.35)", pos: "72% -3%", size: "59px 9px" },
      { color: "rgba(70, 180, 70,, 0.35)", pos: "74% 100%", size: "42px 7px" },
      { color: "rgba(20, 150, 130,, 0.3)", pos: "100% 27%", size: "10px 17px" },
      { color: "rgba(90, 200, 80,, 0.4)", pos: "100% 27%", size: "10px 18px" },
      { color: "rgba(40, 170, 110,, 0.3)", pos: "100% 27%", size: "5px 10px" },
      { color: "rgba(120, 210, 70,, 0.3)", pos: "100% 27%", size: "11px 12px" }
    ]
  },
  candy: {
    border: [
      { color: "rgb(240, 70, 170)", pos: "2% 68%", size: "9px 18px" },
      { color: "rgb(255, 90, 140)", pos: "2% 68%", size: "4px 8px" },
      { color: "rgb(215, 60, 200)", pos: "72% -3%", size: "59px 9px" },
      { color: "rgb(255, 110, 180)", pos: "74% 100%", size: "42px 7px" },
      { color: "rgb(200, 80, 240)", pos: "100% 27%", size: "10px 17px" },
      { color: "rgb(250, 60, 150)", pos: "100% 27%", size: "10px 18px" },
      { color: "rgb(230, 120, 220)", pos: "100% 27%", size: "5px 10px" },
      { color: "rgb(245, 85, 165)", pos: "100% 27%", size: "11px 12px" }
    ],
    inner: [
      { color: "rgba(210, 70, 230,, 0.5)", pos: "2% 68%", size: "9px 18px" },
      { color: "rgba(240, 70, 170,, 0.45)", pos: "2% 68%", size: "4px 8px" },
      { color: "rgba(255, 90, 140,, 0.35)", pos: "72% -3%", size: "59px 9px" },
      { color: "rgba(215, 60, 200,, 0.35)", pos: "74% 100%", size: "42px 7px" },
      { color: "rgba(255, 110, 180,, 0.3)", pos: "100% 27%", size: "10px 17px" },
      { color: "rgba(200, 80, 240,, 0.4)", pos: "100% 27%", size: "10px 18px" },
      { color: "rgba(250, 60, 150,, 0.3)", pos: "100% 27%", size: "5px 10px" },
      { color: "rgba(230, 120, 220,, 0.3)", pos: "100% 27%", size: "11px 12px" }
    ]
  },
  ice: {
    border: [
      { color: "rgb(90, 200, 240)", pos: "2% 68%", size: "9px 18px" },
      { color: "rgb(60, 175, 230)", pos: "2% 68%", size: "4px 8px" },
      { color: "rgb(130, 220, 250)", pos: "72% -3%", size: "59px 9px" },
      { color: "rgb(70, 190, 215)", pos: "74% 100%", size: "42px 7px" },
      { color: "rgb(110, 210, 255)", pos: "100% 27%", size: "10px 17px" },
      { color: "rgb(50, 165, 220)", pos: "100% 27%", size: "10px 18px" },
      { color: "rgb(150, 230, 250)", pos: "100% 27%", size: "5px 10px" },
      { color: "rgb(85, 195, 235)", pos: "100% 27%", size: "11px 12px" }
    ],
    inner: [
      { color: "rgba(65, 180, 245,, 0.5)", pos: "2% 68%", size: "9px 18px" },
      { color: "rgba(90, 200, 240,, 0.45)", pos: "2% 68%", size: "4px 8px" },
      { color: "rgba(60, 175, 230,, 0.35)", pos: "72% -3%", size: "59px 9px" },
      { color: "rgba(130, 220, 250,, 0.35)", pos: "74% 100%", size: "42px 7px" },
      { color: "rgba(70, 190, 215,, 0.3)", pos: "100% 27%", size: "10px 17px" },
      { color: "rgba(110, 210, 255,, 0.4)", pos: "100% 27%", size: "10px 18px" },
      { color: "rgba(50, 165, 220,, 0.3)", pos: "100% 27%", size: "5px 10px" },
      { color: "rgba(150, 230, 250,, 0.3)", pos: "100% 27%", size: "11px 12px" }
    ]
  },
  gold: {
    border: [
      { color: "rgb(240, 190, 60)", pos: "2% 68%", size: "9px 18px" },
      { color: "rgb(255, 210, 90)", pos: "2% 68%", size: "4px 8px" },
      { color: "rgb(225, 165, 40)", pos: "72% -3%", size: "59px 9px" },
      { color: "rgb(250, 200, 70)", pos: "74% 100%", size: "42px 7px" },
      { color: "rgb(255, 225, 120)", pos: "100% 27%", size: "10px 17px" },
      { color: "rgb(230, 175, 50)", pos: "100% 27%", size: "10px 18px" },
      { color: "rgb(245, 205, 85)", pos: "100% 27%", size: "5px 10px" },
      { color: "rgb(215, 155, 35)", pos: "100% 27%", size: "11px 12px" }
    ],
    inner: [
      { color: "rgba(255, 215, 100,, 0.5)", pos: "2% 68%", size: "9px 18px" },
      { color: "rgba(240, 190, 60,, 0.45)", pos: "2% 68%", size: "4px 8px" },
      { color: "rgba(255, 210, 90,, 0.35)", pos: "72% -3%", size: "59px 9px" },
      { color: "rgba(225, 165, 40,, 0.35)", pos: "74% 100%", size: "42px 7px" },
      { color: "rgba(250, 200, 70,, 0.3)", pos: "100% 27%", size: "10px 17px" },
      { color: "rgba(255, 225, 120,, 0.4)", pos: "100% 27%", size: "10px 18px" },
      { color: "rgba(230, 175, 50,, 0.3)", pos: "100% 27%", size: "5px 10px" },
      { color: "rgba(245, 205, 85,, 0.3)", pos: "100% 27%", size: "11px 12px" }
    ]
  }
};
function Ae(a) {
  return Se[a].border.map((o) => `radial-gradient(ellipse ${o.size} at ${o.pos}, ${o.color}, transparent)`).join(`,
    `);
}
function _e(a) {
  return Se[a].inner.map((o) => `radial-gradient(ellipse ${o.size} at ${o.pos}, ${o.color}, transparent)`).join(`,
    `);
}
function je(a) {
  return G[a].border.map((o) => `radial-gradient(ellipse ${o.size} at ${o.pos}, ${o.color}, transparent)`).join(`,
    `);
}
function Te(a) {
  const e = G[a], o = a === "mono" ? 0.225 : 0.45;
  return e.border.map((r) => {
    const t = r.color.replace("rgb(", "rgba(").replace(")", `, ${o})`);
    return `radial-gradient(ellipse ${r.size.split(" ").map((i) => {
      const c = parseInt(i);
      return `${Math.round(c * 0.9)}px`;
    }).join(" ")} at ${r.pos}, ${t}, transparent)`;
  }).join(`,
    `);
}
function Ne(a, e) {
  const o = G[a];
  return e ? o.spike : o.spikeLt;
}
var Ve = {
  colorful: {
    dark: [
      { color: "rgb(255, 50, 100)", sizeW: 36, sizeH: 36, offsetX: 0, offsetY: 2 },
      { color: "rgb(40, 180, 220)", sizeW: 30, sizeH: 32, offsetX: 39, offsetY: 0 },
      { color: "rgb(50, 200, 80)", sizeW: 33, sizeH: 28, offsetX: -36, offsetY: 2 },
      { color: "rgb(180, 40, 240)", sizeW: 29, sizeH: 34, offsetX: -54, offsetY: 0 },
      { color: "rgb(255, 160, 30)", sizeW: 27, sizeH: 30, offsetX: 51, offsetY: -1 },
      { color: "rgb(100, 70, 255)", sizeW: 36, sizeH: 24, offsetX: 21, offsetY: 1 },
      { color: "rgb(40, 140, 255)", sizeW: 30, sizeH: 22, offsetX: -21, offsetY: 0 },
      { color: "rgb(240, 50, 180)", sizeW: 25, sizeH: 28, offsetX: 66, offsetY: 1 },
      { color: "rgb(30, 185, 170)", sizeW: 23, sizeH: 30, offsetX: -66, offsetY: -1 }
    ],
    light: [
      { color: "rgb(255, 50, 100)", sizeW: 45, sizeH: 36, offsetX: 0, offsetY: 2 },
      { color: "rgb(40, 140, 255)", sizeW: 35, sizeH: 32, offsetX: 65, offsetY: 0 },
      { color: "rgb(50, 200, 80)", sizeW: 40, sizeH: 28, offsetX: -60, offsetY: 2 },
      { color: "rgb(180, 40, 240)", sizeW: 35, sizeH: 34, offsetX: -90, offsetY: 0 },
      { color: "rgb(30, 185, 170)", sizeW: 38, sizeH: 30, offsetX: 85, offsetY: -1 },
      { color: "rgb(100, 70, 255)", sizeW: 50, sizeH: 24, offsetX: 35, offsetY: 1 },
      { color: "rgb(40, 140, 255)", sizeW: 40, sizeH: 22, offsetX: -35, offsetY: 0 },
      { color: "rgb(255, 120, 40)", sizeW: 35, sizeH: 28, offsetX: 110, offsetY: 1 },
      { color: "rgb(240, 50, 180)", sizeW: 30, sizeH: 30, offsetX: -110, offsetY: -1 }
    ]
  },
  mono: {
    dark: [
      { color: "rgb(200, 200, 200)", sizeW: 36, sizeH: 36, offsetX: 0, offsetY: 2 },
      { color: "rgb(170, 170, 170)", sizeW: 30, sizeH: 32, offsetX: 39, offsetY: 0 },
      { color: "rgb(155, 155, 155)", sizeW: 33, sizeH: 28, offsetX: -36, offsetY: 2 },
      { color: "rgb(185, 185, 185)", sizeW: 29, sizeH: 34, offsetX: -54, offsetY: 0 },
      { color: "rgb(165, 165, 165)", sizeW: 27, sizeH: 30, offsetX: 51, offsetY: -1 },
      { color: "rgb(180, 180, 180)", sizeW: 36, sizeH: 24, offsetX: 21, offsetY: 1 },
      { color: "rgb(160, 160, 160)", sizeW: 30, sizeH: 22, offsetX: -21, offsetY: 0 },
      { color: "rgb(175, 175, 175)", sizeW: 25, sizeH: 28, offsetX: 66, offsetY: 1 },
      { color: "rgb(190, 190, 190)", sizeW: 23, sizeH: 30, offsetX: -66, offsetY: -1 }
    ],
    light: [
      { color: "rgb(100, 100, 100)", sizeW: 45, sizeH: 36, offsetX: 0, offsetY: 2 },
      { color: "rgb(80, 80, 80)", sizeW: 35, sizeH: 32, offsetX: 65, offsetY: 0 },
      { color: "rgb(90, 90, 90)", sizeW: 40, sizeH: 28, offsetX: -60, offsetY: 2 },
      { color: "rgb(70, 70, 70)", sizeW: 35, sizeH: 34, offsetX: -90, offsetY: 0 },
      { color: "rgb(85, 85, 85)", sizeW: 38, sizeH: 30, offsetX: 85, offsetY: -1 },
      { color: "rgb(95, 95, 95)", sizeW: 50, sizeH: 24, offsetX: 35, offsetY: 1 },
      { color: "rgb(75, 75, 75)", sizeW: 40, sizeH: 22, offsetX: -35, offsetY: 0 },
      { color: "rgb(105, 105, 105)", sizeW: 35, sizeH: 28, offsetX: 110, offsetY: 1 },
      { color: "rgb(65, 65, 65)", sizeW: 30, sizeH: 30, offsetX: -110, offsetY: -1 }
    ]
  },
  ocean: {
    dark: [
      { color: "rgb(100, 80, 220)", sizeW: 36, sizeH: 36, offsetX: 0, offsetY: 2 },
      { color: "rgb(60, 120, 255)", sizeW: 30, sizeH: 32, offsetX: 39, offsetY: 0 },
      { color: "rgb(80, 100, 200)", sizeW: 33, sizeH: 28, offsetX: -36, offsetY: 2 },
      { color: "rgb(130, 70, 255)", sizeW: 29, sizeH: 34, offsetX: -54, offsetY: 0 },
      { color: "rgb(70, 130, 255)", sizeW: 27, sizeH: 30, offsetX: 51, offsetY: -1 },
      { color: "rgb(120, 80, 255)", sizeW: 36, sizeH: 24, offsetX: 21, offsetY: 1 },
      { color: "rgb(90, 110, 230)", sizeW: 30, sizeH: 22, offsetX: -21, offsetY: 0 },
      { color: "rgb(110, 90, 240)", sizeW: 25, sizeH: 28, offsetX: 66, offsetY: 1 },
      { color: "rgb(140, 100, 255)", sizeW: 23, sizeH: 30, offsetX: -66, offsetY: -1 }
    ],
    light: [
      { color: "rgb(80, 60, 200)", sizeW: 45, sizeH: 36, offsetX: 0, offsetY: 2 },
      { color: "rgb(50, 100, 220)", sizeW: 35, sizeH: 32, offsetX: 65, offsetY: 0 },
      { color: "rgb(70, 90, 190)", sizeW: 40, sizeH: 28, offsetX: -60, offsetY: 2 },
      { color: "rgb(110, 60, 220)", sizeW: 35, sizeH: 34, offsetX: -90, offsetY: 0 },
      { color: "rgb(60, 110, 230)", sizeW: 38, sizeH: 30, offsetX: 85, offsetY: -1 },
      { color: "rgb(100, 70, 240)", sizeW: 50, sizeH: 24, offsetX: 35, offsetY: 1 },
      { color: "rgb(80, 100, 210)", sizeW: 40, sizeH: 22, offsetX: -35, offsetY: 0 },
      { color: "rgb(90, 80, 225)", sizeW: 35, sizeH: 28, offsetX: 110, offsetY: 1 },
      { color: "rgb(120, 90, 245)", sizeW: 30, sizeH: 30, offsetX: -110, offsetY: -1 }
    ]
  },
  sunset: {
    dark: [
      { color: "rgb(255, 100, 60)", sizeW: 36, sizeH: 36, offsetX: 0, offsetY: 2 },
      { color: "rgb(255, 180, 50)", sizeW: 30, sizeH: 32, offsetX: 39, offsetY: 0 },
      { color: "rgb(255, 140, 70)", sizeW: 33, sizeH: 28, offsetX: -36, offsetY: 2 },
      { color: "rgb(255, 80, 80)", sizeW: 29, sizeH: 34, offsetX: -54, offsetY: 0 },
      { color: "rgb(255, 200, 60)", sizeW: 27, sizeH: 30, offsetX: 51, offsetY: -1 },
      { color: "rgb(255, 120, 50)", sizeW: 36, sizeH: 24, offsetX: 21, offsetY: 1 },
      { color: "rgb(255, 160, 80)", sizeW: 30, sizeH: 22, offsetX: -21, offsetY: 0 },
      { color: "rgb(255, 90, 60)", sizeW: 25, sizeH: 28, offsetX: 66, offsetY: 1 },
      { color: "rgb(255, 70, 70)", sizeW: 23, sizeH: 30, offsetX: -66, offsetY: -1 }
    ],
    light: [
      { color: "rgb(220, 80, 40)", sizeW: 45, sizeH: 36, offsetX: 0, offsetY: 2 },
      { color: "rgb(230, 150, 30)", sizeW: 35, sizeH: 32, offsetX: 65, offsetY: 0 },
      { color: "rgb(210, 110, 50)", sizeW: 40, sizeH: 28, offsetX: -60, offsetY: 2 },
      { color: "rgb(200, 60, 60)", sizeW: 35, sizeH: 34, offsetX: -90, offsetY: 0 },
      { color: "rgb(220, 170, 40)", sizeW: 38, sizeH: 30, offsetX: 85, offsetY: -1 },
      { color: "rgb(210, 100, 30)", sizeW: 50, sizeH: 24, offsetX: 35, offsetY: 1 },
      { color: "rgb(230, 130, 60)", sizeW: 40, sizeH: 22, offsetX: -35, offsetY: 0 },
      { color: "rgb(190, 70, 50)", sizeW: 35, sizeH: 28, offsetX: 110, offsetY: 1 },
      { color: "rgb(180, 50, 50)", sizeW: 30, sizeH: 30, offsetX: -110, offsetY: -1 }
    ]
  },
  forest: {
    dark: [
      { color: "rgb(46, 160, 90)", sizeW: 36, sizeH: 36, offsetX: 0, offsetY: 2 },
      { color: "rgb(30, 190, 120)", sizeW: 30, sizeH: 32, offsetX: 39, offsetY: 0 },
      { color: "rgb(70, 180, 70)", sizeW: 33, sizeH: 28, offsetX: -36, offsetY: 2 },
      { color: "rgb(20, 150, 130)", sizeW: 29, sizeH: 34, offsetX: -54, offsetY: 0 },
      { color: "rgb(90, 200, 80)", sizeW: 27, sizeH: 30, offsetX: 51, offsetY: -1 },
      { color: "rgb(40, 170, 110)", sizeW: 36, sizeH: 24, offsetX: 21, offsetY: 1 },
      { color: "rgb(120, 210, 70)", sizeW: 30, sizeH: 22, offsetX: -21, offsetY: 0 },
      { color: "rgb(35, 145, 100)", sizeW: 25, sizeH: 28, offsetX: 66, offsetY: 1 },
      { color: "rgb(60, 195, 140)", sizeW: 23, sizeH: 30, offsetX: -66, offsetY: -1 }
    ],
    light: [
      { color: "rgb(33, 115, 65)", sizeW: 45, sizeH: 36, offsetX: 0, offsetY: 2 },
      { color: "rgb(22, 137, 86)", sizeW: 35, sizeH: 32, offsetX: 65, offsetY: 0 },
      { color: "rgb(50, 130, 50)", sizeW: 40, sizeH: 28, offsetX: -60, offsetY: 2 },
      { color: "rgb(14, 108, 94)", sizeW: 35, sizeH: 34, offsetX: -90, offsetY: 0 },
      { color: "rgb(65, 144, 58)", sizeW: 38, sizeH: 30, offsetX: 85, offsetY: -1 },
      { color: "rgb(29, 122, 79)", sizeW: 50, sizeH: 24, offsetX: 35, offsetY: 1 },
      { color: "rgb(86, 151, 50)", sizeW: 40, sizeH: 22, offsetX: -35, offsetY: 0 },
      { color: "rgb(25, 104, 72)", sizeW: 35, sizeH: 28, offsetX: 110, offsetY: 1 },
      { color: "rgb(43, 140, 101)", sizeW: 30, sizeH: 30, offsetX: -110, offsetY: -1 }
    ]
  },
  candy: {
    dark: [
      { color: "rgb(240, 70, 170)", sizeW: 36, sizeH: 36, offsetX: 0, offsetY: 2 },
      { color: "rgb(255, 90, 140)", sizeW: 30, sizeH: 32, offsetX: 39, offsetY: 0 },
      { color: "rgb(215, 60, 200)", sizeW: 33, sizeH: 28, offsetX: -36, offsetY: 2 },
      { color: "rgb(255, 110, 180)", sizeW: 29, sizeH: 34, offsetX: -54, offsetY: 0 },
      { color: "rgb(200, 80, 240)", sizeW: 27, sizeH: 30, offsetX: 51, offsetY: -1 },
      { color: "rgb(250, 60, 150)", sizeW: 36, sizeH: 24, offsetX: 21, offsetY: 1 },
      { color: "rgb(230, 120, 220)", sizeW: 30, sizeH: 22, offsetX: -21, offsetY: 0 },
      { color: "rgb(245, 85, 165)", sizeW: 25, sizeH: 28, offsetX: 66, offsetY: 1 },
      { color: "rgb(210, 70, 230)", sizeW: 23, sizeH: 30, offsetX: -66, offsetY: -1 }
    ],
    light: [
      { color: "rgb(173, 50, 122)", sizeW: 45, sizeH: 36, offsetX: 0, offsetY: 2 },
      { color: "rgb(184, 65, 101)", sizeW: 35, sizeH: 32, offsetX: 65, offsetY: 0 },
      { color: "rgb(155, 43, 144)", sizeW: 40, sizeH: 28, offsetX: -60, offsetY: 2 },
      { color: "rgb(184, 79, 130)", sizeW: 35, sizeH: 34, offsetX: -90, offsetY: 0 },
      { color: "rgb(144, 58, 173)", sizeW: 38, sizeH: 30, offsetX: 85, offsetY: -1 },
      { color: "rgb(180, 43, 108)", sizeW: 50, sizeH: 24, offsetX: 35, offsetY: 1 },
      { color: "rgb(166, 86, 158)", sizeW: 40, sizeH: 22, offsetX: -35, offsetY: 0 },
      { color: "rgb(176, 61, 119)", sizeW: 35, sizeH: 28, offsetX: 110, offsetY: 1 },
      { color: "rgb(151, 50, 166)", sizeW: 30, sizeH: 30, offsetX: -110, offsetY: -1 }
    ]
  },
  ice: {
    dark: [
      { color: "rgb(90, 200, 240)", sizeW: 36, sizeH: 36, offsetX: 0, offsetY: 2 },
      { color: "rgb(60, 175, 230)", sizeW: 30, sizeH: 32, offsetX: 39, offsetY: 0 },
      { color: "rgb(130, 220, 250)", sizeW: 33, sizeH: 28, offsetX: -36, offsetY: 2 },
      { color: "rgb(70, 190, 215)", sizeW: 29, sizeH: 34, offsetX: -54, offsetY: 0 },
      { color: "rgb(110, 210, 255)", sizeW: 27, sizeH: 30, offsetX: 51, offsetY: -1 },
      { color: "rgb(50, 165, 220)", sizeW: 36, sizeH: 24, offsetX: 21, offsetY: 1 },
      { color: "rgb(150, 230, 250)", sizeW: 30, sizeH: 22, offsetX: -21, offsetY: 0 },
      { color: "rgb(85, 195, 235)", sizeW: 25, sizeH: 28, offsetX: 66, offsetY: 1 },
      { color: "rgb(65, 180, 245)", sizeW: 23, sizeH: 30, offsetX: -66, offsetY: -1 }
    ],
    light: [
      { color: "rgb(65, 144, 173)", sizeW: 45, sizeH: 36, offsetX: 0, offsetY: 2 },
      { color: "rgb(43, 126, 166)", sizeW: 35, sizeH: 32, offsetX: 65, offsetY: 0 },
      { color: "rgb(94, 158, 180)", sizeW: 40, sizeH: 28, offsetX: -60, offsetY: 2 },
      { color: "rgb(50, 137, 155)", sizeW: 35, sizeH: 34, offsetX: -90, offsetY: 0 },
      { color: "rgb(79, 151, 184)", sizeW: 38, sizeH: 30, offsetX: 85, offsetY: -1 },
      { color: "rgb(36, 119, 158)", sizeW: 50, sizeH: 24, offsetX: 35, offsetY: 1 },
      { color: "rgb(108, 166, 180)", sizeW: 40, sizeH: 22, offsetX: -35, offsetY: 0 },
      { color: "rgb(61, 140, 169)", sizeW: 35, sizeH: 28, offsetX: 110, offsetY: 1 },
      { color: "rgb(47, 130, 176)", sizeW: 30, sizeH: 30, offsetX: -110, offsetY: -1 }
    ]
  },
  gold: {
    dark: [
      { color: "rgb(240, 190, 60)", sizeW: 36, sizeH: 36, offsetX: 0, offsetY: 2 },
      { color: "rgb(255, 210, 90)", sizeW: 30, sizeH: 32, offsetX: 39, offsetY: 0 },
      { color: "rgb(225, 165, 40)", sizeW: 33, sizeH: 28, offsetX: -36, offsetY: 2 },
      { color: "rgb(250, 200, 70)", sizeW: 29, sizeH: 34, offsetX: -54, offsetY: 0 },
      { color: "rgb(255, 225, 120)", sizeW: 27, sizeH: 30, offsetX: 51, offsetY: -1 },
      { color: "rgb(230, 175, 50)", sizeW: 36, sizeH: 24, offsetX: 21, offsetY: 1 },
      { color: "rgb(245, 205, 85)", sizeW: 30, sizeH: 22, offsetX: -21, offsetY: 0 },
      { color: "rgb(215, 155, 35)", sizeW: 25, sizeH: 28, offsetX: 66, offsetY: 1 },
      { color: "rgb(255, 215, 100)", sizeW: 23, sizeH: 30, offsetX: -66, offsetY: -1 }
    ],
    light: [
      { color: "rgb(173, 137, 43)", sizeW: 45, sizeH: 36, offsetX: 0, offsetY: 2 },
      { color: "rgb(184, 151, 65)", sizeW: 35, sizeH: 32, offsetX: 65, offsetY: 0 },
      { color: "rgb(162, 119, 29)", sizeW: 40, sizeH: 28, offsetX: -60, offsetY: 2 },
      { color: "rgb(180, 144, 50)", sizeW: 35, sizeH: 34, offsetX: -90, offsetY: 0 },
      { color: "rgb(184, 162, 86)", sizeW: 38, sizeH: 30, offsetX: 85, offsetY: -1 },
      { color: "rgb(166, 126, 36)", sizeW: 50, sizeH: 24, offsetX: 35, offsetY: 1 },
      { color: "rgb(176, 148, 61)", sizeW: 40, sizeH: 22, offsetX: -35, offsetY: 0 },
      { color: "rgb(155, 112, 25)", sizeW: 35, sizeH: 28, offsetX: 110, offsetY: 1 },
      { color: "rgb(184, 155, 72)", sizeW: 30, sizeH: 30, offsetX: -110, offsetY: -1 }
    ]
  }
};
function De(a, e, o) {
  return Ve[a][e ? "dark" : "light"].map((t) => {
    const s = t.offsetX === 0 ? "" : t.offsetX > 0 ? ` + ${t.offsetX}px` : ` - ${Math.abs(t.offsetX)}px`, i = t.offsetY === 0 ? "" : t.offsetY > 0 ? ` + ${t.offsetY}px` : ` - ${Math.abs(t.offsetY)}px`;
    return `radial-gradient(ellipse calc(${t.sizeW}px * var(--beam-w-${o})) calc(${t.sizeH}px * var(--beam-h-${o})) at calc(var(--beam-x-${o}) * 100%${s}) calc(100%${i}), ${t.color}, transparent)`;
  }).join(`,
       `);
}
var Ue = {
  colorful: [
    { color: "rgba(255, 50, 100, 0.48)", sizeW: 33, sizeH: 30, offsetX: 0, offsetY: 0 },
    { color: "rgba(40, 180, 220, 0.42)", sizeW: 24, sizeH: 26, offsetX: 39, offsetY: -3 },
    { color: "rgba(50, 200, 80, 0.48)", sizeW: 27, sizeH: 24, offsetX: -36, offsetY: 0 },
    { color: "rgba(180, 40, 240, 0.42)", sizeW: 23, sizeH: 28, offsetX: -54, offsetY: -2 },
    { color: "rgba(255, 160, 30, 0.50)", sizeW: 24, sizeH: 24, offsetX: 51, offsetY: -1 },
    { color: "rgba(100, 70, 255, 0.45)", sizeW: 30, sizeH: 20, offsetX: 21, offsetY: 0 },
    { color: "rgba(40, 140, 255, 0.40)", sizeW: 25, sizeH: 18, offsetX: -21, offsetY: -2 },
    { color: "rgba(240, 50, 180, 0.45)", sizeW: 21, sizeH: 24, offsetX: 66, offsetY: 0 },
    { color: "rgba(30, 185, 170, 0.52)", sizeW: 18, sizeH: 26, offsetX: -66, offsetY: -1 }
  ],
  mono: [
    { color: "rgba(200, 200, 200, 0.48)", sizeW: 33, sizeH: 30, offsetX: 0, offsetY: 0 },
    { color: "rgba(170, 170, 170, 0.42)", sizeW: 24, sizeH: 26, offsetX: 39, offsetY: -3 },
    { color: "rgba(155, 155, 155, 0.48)", sizeW: 27, sizeH: 24, offsetX: -36, offsetY: 0 },
    { color: "rgba(185, 185, 185, 0.42)", sizeW: 23, sizeH: 28, offsetX: -54, offsetY: -2 },
    { color: "rgba(165, 165, 165, 0.50)", sizeW: 24, sizeH: 24, offsetX: 51, offsetY: -1 },
    { color: "rgba(180, 180, 180, 0.45)", sizeW: 30, sizeH: 20, offsetX: 21, offsetY: 0 },
    { color: "rgba(160, 160, 160, 0.40)", sizeW: 25, sizeH: 18, offsetX: -21, offsetY: -2 },
    { color: "rgba(175, 175, 175, 0.45)", sizeW: 21, sizeH: 24, offsetX: 66, offsetY: 0 },
    { color: "rgba(190, 190, 190, 0.52)", sizeW: 18, sizeH: 26, offsetX: -66, offsetY: -1 }
  ],
  ocean: [
    { color: "rgba(100, 80, 220, 0.48)", sizeW: 33, sizeH: 30, offsetX: 0, offsetY: 0 },
    { color: "rgba(60, 120, 255, 0.42)", sizeW: 24, sizeH: 26, offsetX: 39, offsetY: -3 },
    { color: "rgba(80, 100, 200, 0.48)", sizeW: 27, sizeH: 24, offsetX: -36, offsetY: 0 },
    { color: "rgba(130, 70, 255, 0.42)", sizeW: 23, sizeH: 28, offsetX: -54, offsetY: -2 },
    { color: "rgba(70, 130, 255, 0.50)", sizeW: 24, sizeH: 24, offsetX: 51, offsetY: -1 },
    { color: "rgba(120, 80, 255, 0.45)", sizeW: 30, sizeH: 20, offsetX: 21, offsetY: 0 },
    { color: "rgba(90, 110, 230, 0.40)", sizeW: 25, sizeH: 18, offsetX: -21, offsetY: -2 },
    { color: "rgba(110, 90, 240, 0.45)", sizeW: 21, sizeH: 24, offsetX: 66, offsetY: 0 },
    { color: "rgba(140, 100, 255, 0.52)", sizeW: 18, sizeH: 26, offsetX: -66, offsetY: -1 }
  ],
  sunset: [
    { color: "rgba(255, 100, 60, 0.48)", sizeW: 33, sizeH: 30, offsetX: 0, offsetY: 0 },
    { color: "rgba(255, 180, 50, 0.42)", sizeW: 24, sizeH: 26, offsetX: 39, offsetY: -3 },
    { color: "rgba(255, 140, 70, 0.48)", sizeW: 27, sizeH: 24, offsetX: -36, offsetY: 0 },
    { color: "rgba(255, 80, 80, 0.42)", sizeW: 23, sizeH: 28, offsetX: -54, offsetY: -2 },
    { color: "rgba(255, 200, 60, 0.50)", sizeW: 24, sizeH: 24, offsetX: 51, offsetY: -1 },
    { color: "rgba(255, 120, 50, 0.45)", sizeW: 30, sizeH: 20, offsetX: 21, offsetY: 0 },
    { color: "rgba(255, 160, 80, 0.40)", sizeW: 25, sizeH: 18, offsetX: -21, offsetY: -2 },
    { color: "rgba(255, 90, 60, 0.45)", sizeW: 21, sizeH: 24, offsetX: 66, offsetY: 0 },
    { color: "rgba(255, 70, 70, 0.52)", sizeW: 18, sizeH: 26, offsetX: -66, offsetY: -1 }
  ],
  forest: [
    { color: "rgba(46, 160, 90,, 0.48)", sizeW: 33, sizeH: 30, offsetX: 0, offsetY: 0 },
    { color: "rgba(30, 190, 120,, 0.42)", sizeW: 24, sizeH: 26, offsetX: 39, offsetY: -3 },
    { color: "rgba(70, 180, 70,, 0.48)", sizeW: 27, sizeH: 24, offsetX: -36, offsetY: 0 },
    { color: "rgba(20, 150, 130,, 0.42)", sizeW: 23, sizeH: 28, offsetX: -54, offsetY: -2 },
    { color: "rgba(90, 200, 80,, 0.50)", sizeW: 24, sizeH: 24, offsetX: 51, offsetY: -1 },
    { color: "rgba(40, 170, 110,, 0.45)", sizeW: 30, sizeH: 20, offsetX: 21, offsetY: 0 },
    { color: "rgba(120, 210, 70,, 0.40)", sizeW: 25, sizeH: 18, offsetX: -21, offsetY: -2 },
    { color: "rgba(35, 145, 100,, 0.45)", sizeW: 21, sizeH: 24, offsetX: 66, offsetY: 0 },
    { color: "rgba(60, 195, 140,, 0.52)", sizeW: 18, sizeH: 26, offsetX: -66, offsetY: -1 }
  ],
  candy: [
    { color: "rgba(240, 70, 170,, 0.48)", sizeW: 33, sizeH: 30, offsetX: 0, offsetY: 0 },
    { color: "rgba(255, 90, 140,, 0.42)", sizeW: 24, sizeH: 26, offsetX: 39, offsetY: -3 },
    { color: "rgba(215, 60, 200,, 0.48)", sizeW: 27, sizeH: 24, offsetX: -36, offsetY: 0 },
    { color: "rgba(255, 110, 180,, 0.42)", sizeW: 23, sizeH: 28, offsetX: -54, offsetY: -2 },
    { color: "rgba(200, 80, 240,, 0.50)", sizeW: 24, sizeH: 24, offsetX: 51, offsetY: -1 },
    { color: "rgba(250, 60, 150,, 0.45)", sizeW: 30, sizeH: 20, offsetX: 21, offsetY: 0 },
    { color: "rgba(230, 120, 220,, 0.40)", sizeW: 25, sizeH: 18, offsetX: -21, offsetY: -2 },
    { color: "rgba(245, 85, 165,, 0.45)", sizeW: 21, sizeH: 24, offsetX: 66, offsetY: 0 },
    { color: "rgba(210, 70, 230,, 0.52)", sizeW: 18, sizeH: 26, offsetX: -66, offsetY: -1 }
  ],
  ice: [
    { color: "rgba(90, 200, 240,, 0.48)", sizeW: 33, sizeH: 30, offsetX: 0, offsetY: 0 },
    { color: "rgba(60, 175, 230,, 0.42)", sizeW: 24, sizeH: 26, offsetX: 39, offsetY: -3 },
    { color: "rgba(130, 220, 250,, 0.48)", sizeW: 27, sizeH: 24, offsetX: -36, offsetY: 0 },
    { color: "rgba(70, 190, 215,, 0.42)", sizeW: 23, sizeH: 28, offsetX: -54, offsetY: -2 },
    { color: "rgba(110, 210, 255,, 0.50)", sizeW: 24, sizeH: 24, offsetX: 51, offsetY: -1 },
    { color: "rgba(50, 165, 220,, 0.45)", sizeW: 30, sizeH: 20, offsetX: 21, offsetY: 0 },
    { color: "rgba(150, 230, 250,, 0.40)", sizeW: 25, sizeH: 18, offsetX: -21, offsetY: -2 },
    { color: "rgba(85, 195, 235,, 0.45)", sizeW: 21, sizeH: 24, offsetX: 66, offsetY: 0 },
    { color: "rgba(65, 180, 245,, 0.52)", sizeW: 18, sizeH: 26, offsetX: -66, offsetY: -1 }
  ],
  gold: [
    { color: "rgba(240, 190, 60,, 0.48)", sizeW: 33, sizeH: 30, offsetX: 0, offsetY: 0 },
    { color: "rgba(255, 210, 90,, 0.42)", sizeW: 24, sizeH: 26, offsetX: 39, offsetY: -3 },
    { color: "rgba(225, 165, 40,, 0.48)", sizeW: 27, sizeH: 24, offsetX: -36, offsetY: 0 },
    { color: "rgba(250, 200, 70,, 0.42)", sizeW: 23, sizeH: 28, offsetX: -54, offsetY: -2 },
    { color: "rgba(255, 225, 120,, 0.50)", sizeW: 24, sizeH: 24, offsetX: 51, offsetY: -1 },
    { color: "rgba(230, 175, 50,, 0.45)", sizeW: 30, sizeH: 20, offsetX: 21, offsetY: 0 },
    { color: "rgba(245, 205, 85,, 0.40)", sizeW: 25, sizeH: 18, offsetX: -21, offsetY: -2 },
    { color: "rgba(215, 155, 35,, 0.45)", sizeW: 21, sizeH: 24, offsetX: 66, offsetY: 0 },
    { color: "rgba(255, 215, 100,, 0.52)", sizeW: 18, sizeH: 26, offsetX: -66, offsetY: -1 }
  ]
};
function Ke(a, e) {
  return Ue[a].map((r) => {
    const t = r.offsetX === 0 ? "" : r.offsetX > 0 ? ` + ${r.offsetX}px` : ` - ${Math.abs(r.offsetX)}px`, s = r.offsetY === 0 ? "" : ` - ${Math.abs(r.offsetY)}px`;
    return `radial-gradient(ellipse calc(${r.sizeW}px * var(--beam-w-${e})) calc(${r.sizeH}px * var(--beam-h-${e})) at calc(var(--beam-x-${e}) * 100%${t}) calc(100%${s}), ${r.color}, transparent)`;
  }).join(`,
    `);
}
var Qe = {
  colorful: {
    dark: {
      spikes: [
        { color1: "rgb(100, 70, 255)", color2: "rgba(100, 70, 255, 1)" },
        // 36%
        { color1: "rgba(255, 170, 40, 0.59)", color2: "rgba(255, 170, 40, 0.29)" },
        // 50%
        { color1: "rgb(50, 200, 100)", color2: "rgba(50, 200, 100, 1)" },
        // 64%
        { color1: "rgba(200, 50, 240, 0.91)", color2: "rgba(200, 50, 240, 0.45)" },
        // 78%
        { color1: "rgb(40, 140, 255)", color2: "rgba(40, 140, 255, 1)" }
        // 92%
      ]
    },
    light: {
      spikes: [
        { color1: "rgb(80, 50, 200)", color2: "rgba(80, 50, 200, 0.8)" },
        // 36%
        { color1: "rgba(210, 130, 0, 0.7)", color2: "rgba(210, 130, 0, 0.46)" },
        // 50%
        { color1: "rgb(30, 160, 70)", color2: "rgba(30, 160, 70, 0.82)" },
        // 64%
        { color1: "rgb(160, 30, 190)", color2: "rgba(160, 30, 190, 0.7)" },
        // 78%
        { color1: "rgb(30, 100, 200)", color2: "rgba(30, 100, 200, 0.78)" }
        // 92%
      ]
    }
  },
  mono: {
    dark: {
      spikes: [
        { color1: "rgb(200, 200, 200)", color2: "rgba(200, 200, 200, 1)" },
        { color1: "rgba(180, 180, 180, 0.59)", color2: "rgba(180, 180, 180, 0.29)" },
        { color1: "rgb(190, 190, 190)", color2: "rgba(190, 190, 190, 1)" },
        { color1: "rgba(170, 170, 170, 0.91)", color2: "rgba(170, 170, 170, 0.45)" },
        { color1: "rgb(185, 185, 185)", color2: "rgba(185, 185, 185, 1)" }
      ]
    },
    light: {
      spikes: [
        { color1: "rgb(80, 80, 80)", color2: "rgba(80, 80, 80, 0.8)" },
        { color1: "rgba(100, 100, 100, 0.7)", color2: "rgba(100, 100, 100, 0.46)" },
        { color1: "rgb(70, 70, 70)", color2: "rgba(70, 70, 70, 0.82)" },
        { color1: "rgb(90, 90, 90)", color2: "rgba(90, 90, 90, 0.7)" },
        { color1: "rgb(85, 85, 85)", color2: "rgba(85, 85, 85, 0.78)" }
      ]
    }
  },
  ocean: {
    dark: {
      spikes: [
        { color1: "rgb(100, 80, 255)", color2: "rgb(100, 80, 255)" },
        { color1: "rgba(80, 130, 220, 0.59)", color2: "rgba(80, 130, 220, 0.29)" },
        { color1: "rgb(60, 100, 255)", color2: "rgb(60, 100, 255)" },
        { color1: "rgba(90, 120, 200, 0.91)", color2: "rgba(90, 120, 200, 0.45)" },
        { color1: "rgb(120, 90, 255)", color2: "rgb(120, 90, 255)" }
      ]
    },
    light: {
      spikes: [
        { color1: "rgb(50, 40, 180)", color2: "rgba(50, 40, 180, 0.8)" },
        { color1: "rgba(40, 80, 200, 0.7)", color2: "rgba(40, 80, 200, 0.46)" },
        { color1: "rgb(30, 50, 190)", color2: "rgba(30, 50, 190, 0.82)" },
        { color1: "rgb(60, 90, 180)", color2: "rgba(60, 90, 180, 0.7)" },
        { color1: "rgb(70, 60, 200)", color2: "rgba(70, 60, 200, 0.78)" }
      ]
    }
  },
  sunset: {
    dark: {
      spikes: [
        { color1: "rgb(255, 100, 80)", color2: "rgb(255, 100, 80)" },
        { color1: "rgba(255, 150, 80, 0.59)", color2: "rgba(255, 150, 80, 0.29)" },
        { color1: "rgb(255, 80, 60)", color2: "rgb(255, 80, 60)" },
        { color1: "rgba(255, 120, 50, 0.91)", color2: "rgba(255, 120, 50, 0.45)" },
        { color1: "rgb(255, 140, 70)", color2: "rgb(255, 140, 70)" }
      ]
    },
    light: {
      spikes: [
        { color1: "rgb(200, 60, 30)", color2: "rgba(200, 60, 30, 0.8)" },
        { color1: "rgba(220, 100, 20, 0.7)", color2: "rgba(220, 100, 20, 0.46)" },
        { color1: "rgb(180, 40, 20)", color2: "rgba(180, 40, 20, 0.82)" },
        { color1: "rgb(210, 80, 10)", color2: "rgba(210, 80, 10, 0.7)" },
        { color1: "rgb(190, 70, 30)", color2: "rgba(190, 70, 30, 0.78)" }
      ]
    }
  },
  forest: {
    dark: {
      spikes: [
        { color1: "rgb(46, 160, 90)", color2: "rgb(30, 190, 120)" },
        { color1: "rgba(70, 180, 70,, 0.59)", color2: "rgba(20, 150, 130,, 0.29)" },
        { color1: "rgb(90, 200, 80)", color2: "rgb(40, 170, 110)" },
        { color1: "rgba(120, 210, 70,, 0.91)", color2: "rgba(35, 145, 100,, 0.45)" },
        { color1: "rgb(60, 195, 140)", color2: "rgb(46, 160, 90)" }
      ]
    },
    light: {
      spikes: [
        { color1: "rgb(33, 115, 65)", color2: "rgba(22, 137, 86,, 0.8)" },
        { color1: "rgba(50, 130, 50,, 0.7)", color2: "rgba(14, 108, 94,, 0.46)" },
        { color1: "rgb(65, 144, 58)", color2: "rgba(29, 122, 79,, 0.82)" },
        { color1: "rgb(86, 151, 50)", color2: "rgba(25, 104, 72,, 0.7)" },
        { color1: "rgb(43, 140, 101)", color2: "rgba(33, 115, 65,, 0.78)" }
      ]
    }
  },
  candy: {
    dark: {
      spikes: [
        { color1: "rgb(240, 70, 170)", color2: "rgb(255, 90, 140)" },
        { color1: "rgba(215, 60, 200,, 0.59)", color2: "rgba(255, 110, 180,, 0.29)" },
        { color1: "rgb(200, 80, 240)", color2: "rgb(250, 60, 150)" },
        { color1: "rgba(230, 120, 220,, 0.91)", color2: "rgba(245, 85, 165,, 0.45)" },
        { color1: "rgb(210, 70, 230)", color2: "rgb(240, 70, 170)" }
      ]
    },
    light: {
      spikes: [
        { color1: "rgb(173, 50, 122)", color2: "rgba(184, 65, 101,, 0.8)" },
        { color1: "rgba(155, 43, 144,, 0.7)", color2: "rgba(184, 79, 130,, 0.46)" },
        { color1: "rgb(144, 58, 173)", color2: "rgba(180, 43, 108,, 0.82)" },
        { color1: "rgb(166, 86, 158)", color2: "rgba(176, 61, 119,, 0.7)" },
        { color1: "rgb(151, 50, 166)", color2: "rgba(173, 50, 122,, 0.78)" }
      ]
    }
  },
  ice: {
    dark: {
      spikes: [
        { color1: "rgb(90, 200, 240)", color2: "rgb(60, 175, 230)" },
        { color1: "rgba(130, 220, 250,, 0.59)", color2: "rgba(70, 190, 215,, 0.29)" },
        { color1: "rgb(110, 210, 255)", color2: "rgb(50, 165, 220)" },
        { color1: "rgba(150, 230, 250,, 0.91)", color2: "rgba(85, 195, 235,, 0.45)" },
        { color1: "rgb(65, 180, 245)", color2: "rgb(90, 200, 240)" }
      ]
    },
    light: {
      spikes: [
        { color1: "rgb(65, 144, 173)", color2: "rgba(43, 126, 166,, 0.8)" },
        { color1: "rgba(94, 158, 180,, 0.7)", color2: "rgba(50, 137, 155,, 0.46)" },
        { color1: "rgb(79, 151, 184)", color2: "rgba(36, 119, 158,, 0.82)" },
        { color1: "rgb(108, 166, 180)", color2: "rgba(61, 140, 169,, 0.7)" },
        { color1: "rgb(47, 130, 176)", color2: "rgba(65, 144, 173,, 0.78)" }
      ]
    }
  },
  gold: {
    dark: {
      spikes: [
        { color1: "rgb(240, 190, 60)", color2: "rgb(255, 210, 90)" },
        { color1: "rgba(225, 165, 40,, 0.59)", color2: "rgba(250, 200, 70,, 0.29)" },
        { color1: "rgb(255, 225, 120)", color2: "rgb(230, 175, 50)" },
        { color1: "rgba(245, 205, 85,, 0.91)", color2: "rgba(215, 155, 35,, 0.45)" },
        { color1: "rgb(255, 215, 100)", color2: "rgb(240, 190, 60)" }
      ]
    },
    light: {
      spikes: [
        { color1: "rgb(173, 137, 43)", color2: "rgba(184, 151, 65,, 0.8)" },
        { color1: "rgba(162, 119, 29,, 0.7)", color2: "rgba(180, 144, 50,, 0.46)" },
        { color1: "rgb(184, 162, 86)", color2: "rgba(166, 126, 36,, 0.82)" },
        { color1: "rgb(176, 148, 61)", color2: "rgba(155, 112, 25,, 0.7)" },
        { color1: "rgb(184, 155, 72)", color2: "rgba(173, 137, 43,, 0.78)" }
      ]
    }
  }
};
function J(a, e) {
  const o = a.match(/^rgba\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*[\d.]+\s*\)$/);
  if (o) return `rgba(${o[1]}, ${o[2]}, ${o[3]}, ${e})`;
  const r = a.match(/^rgb\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)\s*\)$/);
  return r ? `rgba(${r[1]}, ${r[2]}, ${r[3]}, ${e})` : a;
}
function q(a, e) {
  const o = a.match(/^rgba\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)\s*\)$/);
  if (o) return `rgba(${o[1]}, ${o[2]}, ${o[3]}, ${(parseFloat(o[4]) * e).toFixed(2)})`;
  const r = a.match(/^rgb\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)\s*\)$/);
  return r ? `rgba(${r[1]}, ${r[2]}, ${r[3]}, ${e.toFixed(2)})` : a;
}
function Ze(a, e, o) {
  const r = Ne(a, e), t = Qe[a][e ? "dark" : "light"], s = a === "mono", i = s ? 0.14 : 1, c = s ? q(r.primary, 0.14) : r.primary, p = s ? q(r.primary, 0.09) : r.primary, b = s ? q(r.secondary, 0.12) : r.secondary, g = s ? J(r.secondary, 0.06) : J(r.secondary, 0.49), n = t.spikes.map(
    (k) => s ? { color1: q(k.color1, i), color2: q(k.color2, i * 0.7) } : k
  ), l = s ? "12px" : "0.8px", f = s ? "14px" : "2px", W = s ? "12px" : "1.2px", y = s ? "10px" : "0.6px", d = s ? "42px" : "92px", m = s ? "38px" : "72px", H = s ? "40px" : "85px", X = s ? "32px" : "60px", O = s ? "12px" : "1px", $ = s ? "rgba(255, 255, 255, 0.5)" : "rgba(255, 255, 255, 1)", Y = s ? "rgba(255, 255, 255, 0.45)" : "rgba(255, 255, 255, 0.9)", x = s ? "rgba(255, 255, 255, 0.25)" : "rgba(255, 255, 255, 0.5)", w = s ? "rgba(255, 255, 255, 0.15)" : "rgba(255, 255, 255, 0.3)", v = s ? "rgba(255, 255, 255, 0.06)" : "rgba(255, 255, 255, 0.12)", u = s ? "rgba(255, 255, 255, 0.015)" : "rgba(255, 255, 255, 0.03)";
  if (e)
    return `radial-gradient(ellipse calc(${l} * var(--beam-spike-${o}) * var(--beam-spike-mul, 1)) calc(${d} * var(--beam-h-${o}) * var(--beam-spike-mul, 1)) at 8% calc(100% - 2px), ${c}, ${p} 30%, transparent 88%),
       radial-gradient(ellipse calc(10px * var(--beam-spike2-${o}) * var(--beam-spike-mul, 1)) calc(35px * var(--beam-h-${o}) * var(--beam-spike-mul, 1)) at 22% calc(100% - 4px), ${b}, ${g} 50%, transparent 95%),
       radial-gradient(ellipse calc(${f} * (2 - var(--beam-spike-${o})) * var(--beam-spike-mul, 1)) calc(${m} * var(--beam-h-${o}) * var(--beam-spike-mul, 1)) at 36% calc(100% - 3px), ${n[0].color1}, ${n[0].color2} 40%, transparent 90%),
       radial-gradient(ellipse calc(14px * var(--beam-spike2-${o}) * var(--beam-spike-mul, 1)) calc(28px * var(--beam-h-${o}) * var(--beam-spike-mul, 1)) at 50% calc(100% - 2px), ${n[1].color1}, ${n[1].color2} 55%, transparent 96%),
       radial-gradient(ellipse calc(${W} * (2 - var(--beam-spike2-${o})) * var(--beam-spike-mul, 1)) calc(${H} * var(--beam-h-${o}) * var(--beam-spike-mul, 1)) at 64% calc(100% - 4px), ${n[2].color1}, ${n[2].color2} 35%, transparent 89%),
       radial-gradient(ellipse calc(7px * var(--beam-spike-${o}) * var(--beam-spike-mul, 1)) calc(45px * var(--beam-h-${o}) * var(--beam-spike-mul, 1)) at 78% calc(100% - 2px), ${n[3].color1}, ${n[3].color2} 48%, transparent 94%),
       radial-gradient(ellipse calc(${y} * (2 - var(--beam-spike-${o})) * var(--beam-spike-mul, 1)) calc(${X} * var(--beam-h-${o}) * var(--beam-spike-mul, 1)) at 92% calc(100% - 3px), ${n[4].color1}, ${n[4].color2} 42%, transparent 91%),
       radial-gradient(ellipse calc(21px * var(--beam-spike-${o})) calc(15px * var(--beam-spike2-${o})) at calc(var(--beam-x-${o}) * 100%) calc(100% + 1px), ${$} 0%, ${Y} 20%, ${x} 50%, transparent 100%),
       radial-gradient(ellipse calc(42px * var(--beam-w-${o})) calc(40px * var(--beam-h-${o})) at calc(var(--beam-x-${o}) * 100%) 100%, ${w} 0%, ${v} 25%, ${u} 55%, transparent 80%)`;
  {
    const k = s ? q(r.primary, 0.11) : J(r.primary, 0.85), z = s ? q(r.secondary, 0.09) : J(r.secondary, 0.7);
    return `radial-gradient(ellipse calc(${l} * var(--beam-spike-${o}) * var(--beam-spike-mul, 1)) calc(${d} * var(--beam-h-${o}) * var(--beam-spike-mul, 1)) at 8% calc(100% - 2px), ${c}, ${k} 30%, transparent 88%),
       radial-gradient(ellipse calc(10px * var(--beam-spike2-${o}) * var(--beam-spike-mul, 1)) calc(35px * var(--beam-h-${o}) * var(--beam-spike-mul, 1)) at 22% calc(100% - 4px), ${b}, ${z} 50%, transparent 95%),
       radial-gradient(ellipse calc(${f} * (2 - var(--beam-spike-${o})) * var(--beam-spike-mul, 1)) calc(${m} * var(--beam-h-${o}) * var(--beam-spike-mul, 1)) at 36% calc(100% - 3px), ${n[0].color1}, ${n[0].color2} 40%, transparent 90%),
       radial-gradient(ellipse calc(14px * var(--beam-spike2-${o}) * var(--beam-spike-mul, 1)) calc(28px * var(--beam-h-${o}) * var(--beam-spike-mul, 1)) at 50% calc(100% - 2px), ${n[1].color1}, ${n[1].color2} 55%, transparent 96%),
       radial-gradient(ellipse calc(${W} * (2 - var(--beam-spike2-${o})) * var(--beam-spike-mul, 1)) calc(${H} * var(--beam-h-${o}) * var(--beam-spike-mul, 1)) at 64% calc(100% - 4px), ${n[2].color1}, ${n[2].color2} 35%, transparent 89%),
       radial-gradient(ellipse calc(7px * var(--beam-spike-${o}) * var(--beam-spike-mul, 1)) calc(45px * var(--beam-h-${o}) * var(--beam-spike-mul, 1)) at 78% calc(100% - 2px), ${n[3].color1}, ${n[3].color2} 48%, transparent 94%),
       radial-gradient(ellipse calc(${O} * (2 - var(--beam-spike-${o})) * var(--beam-spike-mul, 1)) calc(${X} * var(--beam-h-${o}) * var(--beam-spike-mul, 1)) at 92% calc(100% - 3px), ${n[4].color1}, ${n[4].color2} 42%, transparent 91%),
       radial-gradient(ellipse calc(50px * var(--beam-w-${o})) calc(32px * var(--beam-h-${o})) at calc(var(--beam-x-${o}) * 100%) calc(100%), rgba(0, 0, 0, 0.5) 0%, rgba(0, 0, 0, 0.18) 30%, rgba(0, 0, 0, 0.03) 60%, transparent 85%)`;
  }
}
var Fe = [
  { region: 1, quad: "tl" },
  { region: 2, quad: "tl" },
  { region: 3, quad: "bl" },
  { region: 1, quad: "bl" },
  { region: 2, quad: "br" },
  { region: 3, quad: "br" },
  { region: 1, quad: "tr" },
  { region: 2, quad: "tr" },
  { region: 3, quad: "tr" }
];
var Je = [
  [65, 35],
  [55, 30],
  [35, 65],
  [15, 30],
  [173, 28],
  [80, 22],
  [69, 28],
  [22, 38],
  [47, 44]
];
var eo = [
  { ci: 0, region: 1, quad: "tl", w: 84, h: 48 },
  { ci: 1, region: 2, quad: "tl", w: 72, h: 42 },
  { ci: 2, region: 3, quad: "bl", w: 48, h: 84 },
  { ci: 4, region: 2, quad: "br", w: 216, h: 38 },
  { ci: 5, region: 3, quad: "br", w: 102, h: 31 },
  { ci: 6, region: 1, quad: "tr", w: 89, h: 38 },
  { ci: 8, region: 3, quad: "tr", w: 62, h: 58 }
];
var Ye = [
  { ci: 0, region: 1, quad: "tl", w: 80, h: 19, x: "27%", y: "0%" },
  { ci: 6, region: 2, quad: "tr", w: 74, h: 11, x: "73%", y: "-1%" },
  { ci: 7, region: 3, quad: "tr", w: 15, h: 44, x: "100%", y: "33%" },
  { ci: 8, region: 1, quad: "br", w: 19, h: 38, x: "101%", y: "72%" },
  { ci: 4, region: 2, quad: "br", w: 84, h: 13, x: "67%", y: "100%" },
  { ci: 1, region: 3, quad: "bl", w: 60, h: 21, x: "24%", y: "101%" },
  { ci: 2, region: 1, quad: "bl", w: 17, h: 40, x: "0%", y: "60%" },
  { ci: 3, region: 2, quad: "tl", w: 13, h: 32, x: "-1%", y: "28%" }
];
var oo = [
  { ci: 0, region: 1, quad: "tl", w: 110, h: 30, x: "27%", y: "3%" },
  { ci: 6, region: 2, quad: "tr", w: 100, h: 20, x: "73%", y: "1%" },
  { ci: 7, region: 3, quad: "tr", w: 26, h: 62, x: "100%", y: "33%" },
  { ci: 8, region: 1, quad: "br", w: 30, h: 56, x: "101%", y: "72%" },
  { ci: 4, region: 2, quad: "br", w: 120, h: 22, x: "67%", y: "99%" },
  { ci: 1, region: 3, quad: "bl", w: 88, h: 32, x: "24%", y: "99%" },
  { ci: 2, region: 1, quad: "bl", w: 28, h: 58, x: "0%", y: "60%" }
];
function ro(a, e, o) {
  const r = a.match(/^rgb\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*\)$/);
  return `rgba(${r ? `${r[1]}, ${r[2]}, ${r[3]}` : "255, 255, 255"}, var(--bop-${e}-${o}))`;
}
function fe(a, e, o, r, t, s, i, c) {
  return `radial-gradient(ellipse calc(${e}px * var(--bw${r}-${c}) * var(--pulse-glow-sx, 1) * var(--pulse-glow-boost, 1)) calc(${o}px * var(--bh${r}-${c}) * var(--bgh-${c}) * var(--pulse-glow-sy, 1) * var(--pulse-glow-boost, 1)) at calc(${s} + var(--bx${r}-${c})) calc(${i} + var(--by${r}-${c})), ${ro(a, t, c)}, transparent)`;
}
function ao(a, e) {
  return G[a].border.map((o, r) => {
    const { region: t, quad: s } = Fe[r], [i, c] = o.pos.split(" "), [p, b] = o.size.split(" ").map(parseFloat);
    return fe(o.color, p, b, t, s, i, c, e);
  }).join(`,
    `);
}
function to(a, e, o) {
  const t = G[a].border.map((b, g) => {
    const { region: n, quad: l } = Fe[g], [f, W] = b.pos.split(" "), [y, d] = Je[g];
    return fe(b.color, y, d, n, l, f, W, e);
  }), s = o ? "255, 255, 255" : "0, 0, 0", i = o ? 0.18 : 0.08, p = [
    ["0%", "0%", "tl"],
    ["100%", "0%", "tr"],
    ["0%", "100%", "bl"],
    ["100%", "100%", "br"]
  ].map(
    ([b, g, n]) => `radial-gradient(ellipse 60px 60px at ${b} ${g}, rgba(${s}, calc(${i} * var(--bop-${n}-${e}))), transparent 70%)`
  );
  return [...t, ...p].join(`,
    `);
}
function we(a, e, o) {
  const r = G[e].border;
  return a.map((t) => {
    const s = r[t.ci], [i, c] = s.pos.split(" ");
    return fe(s.color, t.w, t.h, t.region, t.quad, t.x ?? i, t.y ?? c, o);
  }).join(`,
    `);
}
function Re(a, e, o) {
  const r = G[e].border, t = +o.toFixed(3);
  return a.map((s) => {
    const i = r[s.ci], [c, p] = i.pos.split(" "), b = s.x ?? c, g = s.y ?? p, n = i.color.match(/^rgb\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*\)$/), l = n ? `${n[1]}, ${n[2]}, ${n[3]}` : "255, 255, 255";
    return `radial-gradient(ellipse calc(${s.w}px * var(--pulse-glow-sx, 1) * var(--pulse-glow-boost, 1)) calc(${s.h}px * var(--pulse-glow-sy, 1) * var(--pulse-glow-boost, 1)) at ${b} ${g}, rgba(${l}, ${t}), transparent)`;
  }).join(`,
    `);
}
function N(a) {
  return `
[data-beam="${a}"][data-paused],
[data-beam="${a}"][data-paused]::after,
[data-beam="${a}"][data-paused]::before,
[data-beam="${a}"][data-paused] [data-beam-bloom] {
  animation-play-state: paused !important;
}`;
}
function Me(a) {
  const e = ["bw1", "bh1", "bw2", "bh2", "bw3", "bh3", "bgh", "bop-tl", "bop-tr", "bop-bl", "bop-br"], o = ["bx1", "by1", "bx2", "by2", "bx3", "by3"], r = e.map(
    (s) => `@property --${s}-${a} {
  syntax: "<number>";
  initial-value: 1;
  inherits: true;
}`
  ).join(`

`), t = o.map(
    (s) => `@property --${s}-${a} {
  syntax: "<length>";
  initial-value: 0px;
  inherits: true;
}`
  ).join(`

`);
  return `${r}

${t}

@property --beam-opacity-${a} {
  syntax: "<number>";
  initial-value: 0;
  inherits: true;
}

@property --beam-hue-${a} {
  syntax: "<angle>";
  initial-value: 0deg;
  inherits: true;
}`;
}
function ge(a, e, o) {
  const r = e === "dark", t = o / 2.3;
  return a === "pulse-inner" ? {
    sp: 0.28,
    dr: r ? 33 : 40,
    op: r ? 0.48 : 0.45,
    gh: r ? 0.34 : 0.22,
    bs: (r ? 1.9 : 2.6) * t,
    ss: (r ? 2.6 : 4.6) * t,
    ghs: (r ? 2.4 : 5.5) * t,
    // Full hue revolution period (seconds) — colors continuously cycle.
    huePeriod: 16
  } : {
    sp: r ? 0.28 : 0.36,
    dr: r ? 14 : 19,
    op: r ? 0.46 : 0,
    gh: r ? 0.16 : 0.58,
    bs: (r ? 2.3 : 3.7) * t,
    ss: (r ? 6.4 : 4.6) * t,
    ghs: (r ? 2.4 : 3.8) * t,
    // Full hue revolution period (seconds) — colors continuously cycle.
    huePeriod: 14
  };
}
function so(a, e) {
  const { sp: o, dr: r, op: t, gh: s, bs: i, ss: c, ghs: p } = e;
  return [
    { prop: `--bw1-${a}`, a: 1 - o, b: 1 + o * 1.1, period: c * 0.9, delay: 0, unit: "" },
    { prop: `--bh1-${a}`, a: 1 + o * 0.9, b: 1 - o * 0.85, period: c * 1.26, delay: 0, unit: "" },
    { prop: `--bx1-${a}`, a: -r, b: r * 0.9, period: i * 1.6, delay: 0, unit: "px" },
    { prop: `--by1-${a}`, a: r * 0.55, b: -r * 0.7, period: i * 1.6, delay: 0, unit: "px" },
    { prop: `--bw2-${a}`, a: 1 + o, b: 1 - o * 0.85, period: c * 1.1, delay: 0, unit: "" },
    { prop: `--bh2-${a}`, a: 1 - o * 0.8, b: 1 + o * 1.05, period: c * 0.81, delay: 0, unit: "" },
    { prop: `--bx2-${a}`, a: r * 0.8, b: -r * 0.9, period: i * 1.88, delay: 0, unit: "px" },
    { prop: `--by2-${a}`, a: -r, b: r * 0.65, period: i * 1.88, delay: 0, unit: "px" },
    { prop: `--bw3-${a}`, a: 1 - o * 0.6, b: 1 + o * 1.15, period: c * 0.98, delay: 0, unit: "" },
    { prop: `--bh3-${a}`, a: 1 + o * 0.75, b: 1 - o, period: c * 1.4, delay: 0, unit: "" },
    { prop: `--bx3-${a}`, a: -r * 0.6, b: r, period: i * 1.45, delay: 0, unit: "px" },
    { prop: `--by3-${a}`, a: -r * 0.85, b: r * 0.45, period: i * 1.45, delay: 0, unit: "px" },
    { prop: `--bgh-${a}`, a: 1 - s, b: 1 + s, period: p, delay: 0, unit: "" },
    { prop: `--bop-tl-${a}`, a: 1 - t, b: 1, period: i, delay: 0, unit: "" },
    { prop: `--bop-tr-${a}`, a: 1 - t, b: 1, period: i * 1.32, delay: i * 0.28, unit: "" },
    { prop: `--bop-bl-${a}`, a: 1 - t, b: 1, period: i * 0.84, delay: i * 0.55, unit: "" },
    { prop: `--bop-br-${a}`, a: 1 - t, b: 1, period: i * 1.58, delay: i * 0.83, unit: "" }
  ];
}
function io(a, e, o, r, t, s) {
  if (a !== "pulse-inner" && a !== "pulse-outside") return null;
  const i = ge(a, e, o);
  return {
    oscillators: so(s, i),
    // Pulse colors continuously rotate a full hue circle so the palette is never
    // pinned to fixed edges (no more "always red top-right / green left").
    hue: t ? null : { prop: `--beam-hue-${s}`, range: 360, period: i.huePeriod, continuous: true }
  };
}
function ee(a, e, o) {
  return `  animation: ${e}-${a} ${o}s ease forwards;`;
}
function R(a, e = 1) {
  return Math.max(0.5, Math.round(a * e * 100) / 100);
}
function no(a) {
  const { size: e } = a;
  return e === "line" ? fo(a) : e === "sm" ? co(a) : e === "pulse-inner" ? po(a) : e === "pulse-outside" ? lo(a) : bo(a);
}
function co(a) {
  const {
    id: e,
    borderRadius: o,
    borderWidth: r,
    duration: t,
    strokeOpacity: s,
    innerOpacity: i,
    bloomOpacity: c,
    innerShadow: p,
    colorVariant: b,
    staticColors: g,
    brightness: n,
    saturation: l,
    hueRange: f,
    theme: W,
    glowSize: y = 1
  } = a, d = Math.max(0, o - r), m = b === "mono" ? 0.5 : 1, H = s * m, X = i * m, O = c * m, $ = g ? "" : `animation: beam-hue-shift-${e} 12s ease-in-out infinite;`, Y = g ? "" : `
@keyframes beam-hue-shift-${e} {
  0% { filter: hue-rotate(calc(var(--beam-hue-base, 0deg) - ${f}deg)) brightness(${n.toFixed(2)}) saturate(${l.toFixed(2)}); }
  50% { filter: hue-rotate(calc(var(--beam-hue-base, 0deg) + ${f}deg)) brightness(${n.toFixed(2)}) saturate(${l.toFixed(2)}); }
  100% { filter: hue-rotate(calc(var(--beam-hue-base, 0deg) - ${f}deg)) brightness(${n.toFixed(2)}) saturate(${l.toFixed(2)}); }
}`, x = W === "dark", w = x ? `conic-gradient(
        from var(--beam-angle-${e}),
        transparent 0%, transparent 54%,
        rgba(255, 255, 255, 0.1) 57%,
        rgba(255, 255, 255, 0.3) 60%,
        rgba(255, 255, 255, 0.6) 63%,
        rgba(255, 255, 255, 0.75) 66%,
        rgba(255, 255, 255, 0.6) 69%,
        rgba(255, 255, 255, 0.3) 72%,
        rgba(255, 255, 255, 0.1) 75%,
        transparent 78%, transparent 100%
      )` : `conic-gradient(
        from var(--beam-angle-${e}),
        transparent 0%, transparent 54%,
        rgba(0, 0, 0, 0.08) 57%,
        rgba(0, 0, 0, 0.2) 60%,
        rgba(0, 0, 0, 0.4) 63%,
        rgba(0, 0, 0, 0.55) 66%,
        rgba(0, 0, 0, 0.4) 69%,
        rgba(0, 0, 0, 0.2) 72%,
        rgba(0, 0, 0, 0.08) 75%,
        transparent 78%, transparent 100%
      )`, v = Ae(b), u = _e(b), k = x ? `conic-gradient(
        from var(--beam-angle-${e}),
        transparent 0%, transparent 58%,
        rgba(255, 255, 255, 0.03) 62%,
        rgba(255, 255, 255, 0.08) 65%,
        rgba(255, 255, 255, 0.2) 67%,
        rgba(255, 255, 255, 0.45) 69%,
        rgba(255, 255, 255, 0.85) 70%,
        rgba(255, 255, 255, 0.85) 70.5%,
        rgba(255, 255, 255, 0.45) 71.5%,
        rgba(255, 255, 255, 0.2) 73%,
        rgba(255, 255, 255, 0.08) 75%,
        rgba(255, 255, 255, 0.03) 78%,
        transparent 82%
      )` : `conic-gradient(
        from var(--beam-angle-${e}),
        transparent 0%, transparent 58%,
        rgba(0, 0, 0, 0.02) 62%,
        rgba(0, 0, 0, 0.08) 65%,
        rgba(0, 0, 0, 0.2) 67%,
        rgba(0, 0, 0, 0.4) 69%,
        rgba(0, 0, 0, 0.6) 70%,
        rgba(0, 0, 0, 0.6) 70.5%,
        rgba(0, 0, 0, 0.4) 71.5%,
        rgba(0, 0, 0, 0.2) 73%,
        rgba(0, 0, 0, 0.08) 75%,
        rgba(0, 0, 0, 0.02) 78%,
        transparent 82%
      )`, z = `conic-gradient(
    from var(--beam-angle-${e}),
    transparent 0%, transparent 22%,
    rgba(255, 255, 255, 0.12) 28%, rgba(255, 255, 255, 0.4) 36%,
    white 46%, white 82%,
    rgba(255, 255, 255, 0.4) 88%, rgba(255, 255, 255, 0.12) 94%,
    transparent 97%, transparent 100%
  )`;
  return `
@property --beam-angle-${e} {
  syntax: "<angle>";
  initial-value: 0deg;
  inherits: true;
}

@property --beam-opacity-${e} {
  syntax: "<number>";
  initial-value: 0;
  inherits: true;
}

[data-beam="${e}"] {
  position: relative;
  border-radius: ${o}px;
  overflow: hidden;
}

[data-beam="${e}"][data-active] {
  animation:
    beam-spin-${e} ${t}s linear infinite,
    beam-fade-in-${e} 0.6s ease forwards;
}

[data-beam="${e}"][data-fading] {
  animation:
    beam-spin-${e} ${t}s linear infinite,
    beam-fade-out-${e} 0.5s ease forwards;
}

[data-beam="${e}"][data-active]::after,
[data-beam="${e}"][data-fading]::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: ${d}px;
  padding: ${r}px;
  clip-path: inset(0 round ${o}px);
  background: ${w},${v};
  -webkit-mask:
    conic-gradient(
      from var(--beam-angle-${e}),
      transparent 0%, transparent 30%,
      rgba(255, 255, 255, 0.1) 36%, rgba(255, 255, 255, 0.35) 44%,
      white 52%, white 80%,
      rgba(255, 255, 255, 0.35) 86%, rgba(255, 255, 255, 0.1) 92%,
      transparent 95%, transparent 100%
    ),
    linear-gradient(#fff 0 0) content-box,
    linear-gradient(#fff 0 0);
  -webkit-mask-composite: source-in, xor;
  mask:
    conic-gradient(
      from var(--beam-angle-${e}),
      transparent 0%, transparent 30%,
      rgba(255, 255, 255, 0.1) 36%, rgba(255, 255, 255, 0.35) 44%,
      white 52%, white 80%,
      rgba(255, 255, 255, 0.35) 86%, rgba(255, 255, 255, 0.1) 92%,
      transparent 95%, transparent 100%
    ),
    linear-gradient(#fff 0 0) content-box,
    linear-gradient(#fff 0 0);
  mask-composite: intersect, exclude;
  pointer-events: none;
  z-index: 2;
  opacity: calc(var(--beam-opacity-${e}) * ${H.toFixed(2)} * var(--beam-stroke-opacity, 1) * var(--beam-strength, 1));
  ${$}
}

[data-beam="${e}"][data-active]::before,
[data-beam="${e}"][data-fading]::before {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: ${o}px;
  clip-path: inset(0 round ${o}px);
  background: ${u};
  box-shadow: inset 0 0 5px 1px ${p};
  -webkit-mask-image: ${z};
  -webkit-mask-composite: source-over;
  mask-image: ${z};
  mask-composite: add;
  pointer-events: none;
  z-index: 1;
  opacity: calc(var(--beam-opacity-${e}) * ${X.toFixed(2)} * var(--beam-inner-opacity, 1) * var(--beam-strength, 1));
  ${$}
}

[data-beam="${e}"] [data-beam-bloom] {
  display: none;
  position: absolute;
  inset: 0;
  border-radius: ${d}px;
  clip-path: inset(0 round ${o}px);
  background: ${k};
  -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor;
  mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  mask-composite: exclude;
  padding: ${r}px;
  filter: blur(${R(8, y)}px) brightness(${n.toFixed(2)}) saturate(${l.toFixed(2)});
  pointer-events: none;
  z-index: 3;
  opacity: 0;
}

[data-beam="${e}"][data-active] [data-beam-bloom],
[data-beam="${e}"][data-fading] [data-beam-bloom] {
  display: block;
  opacity: calc(var(--beam-opacity-${e}) * ${O.toFixed(2)} * var(--beam-bloom-opacity, 1) * var(--beam-strength, 1));
}

@keyframes beam-spin-${e} {
  to { --beam-angle-${e}: 360deg; }
}

@keyframes beam-fade-in-${e} {
  to { --beam-opacity-${e}: 1; }
}

@keyframes beam-fade-out-${e} {
  from { --beam-opacity-${e}: 1; }
  to { --beam-opacity-${e}: 0; }
}
${Y}
${N(e)}
`;
}
function bo(a) {
  const {
    id: e,
    borderRadius: o,
    borderWidth: r,
    duration: t,
    strokeOpacity: s,
    innerOpacity: i,
    bloomOpacity: c,
    innerShadow: p,
    colorVariant: b,
    staticColors: g,
    brightness: n,
    saturation: l,
    hueRange: f,
    theme: W,
    glowSize: y = 1
  } = a, d = Math.max(0, o - r), m = b === "mono" ? 0.5 : 1, H = s * m, X = i * m, O = c * m, $ = g ? "" : `animation: beam-hue-shift-${e} 12s ease-in-out infinite;`, Y = g ? "" : `
@keyframes beam-hue-shift-${e} {
  0% { filter: hue-rotate(calc(var(--beam-hue-base, 0deg) - ${f}deg)) brightness(${n.toFixed(2)}) saturate(${l.toFixed(2)}); }
  50% { filter: hue-rotate(calc(var(--beam-hue-base, 0deg) + ${f}deg)) brightness(${n.toFixed(2)}) saturate(${l.toFixed(2)}); }
  100% { filter: hue-rotate(calc(var(--beam-hue-base, 0deg) - ${f}deg)) brightness(${n.toFixed(2)}) saturate(${l.toFixed(2)}); }
}`, x = W === "dark", w = x ? `conic-gradient(
        from var(--beam-angle-${e}),
        transparent 0%, transparent 54%,
        rgba(255, 255, 255, 0.1) 57%,
        rgba(255, 255, 255, 0.3) 60%,
        rgba(255, 255, 255, 0.6) 63%,
        rgba(255, 255, 255, 0.75) 66%,
        rgba(255, 255, 255, 0.6) 69%,
        rgba(255, 255, 255, 0.3) 72%,
        rgba(255, 255, 255, 0.1) 75%,
        transparent 78%, transparent 100%
      )` : `conic-gradient(
        from var(--beam-angle-${e}),
        transparent 0%, transparent 54%,
        rgba(0, 0, 0, 0.08) 57%,
        rgba(0, 0, 0, 0.2) 60%,
        rgba(0, 0, 0, 0.4) 63%,
        rgba(0, 0, 0, 0.55) 66%,
        rgba(0, 0, 0, 0.4) 69%,
        rgba(0, 0, 0, 0.2) 72%,
        rgba(0, 0, 0, 0.08) 75%,
        transparent 78%, transparent 100%
      )`, v = je(b), u = Te(b), k = x ? `conic-gradient(
        from var(--beam-angle-${e}),
        transparent 0%, transparent 58%,
        rgba(255, 255, 255, 0.03) 62%,
        rgba(255, 255, 255, 0.08) 65%,
        rgba(255, 255, 255, 0.2) 67%,
        rgba(255, 255, 255, 0.45) 69%,
        rgba(255, 255, 255, 0.85) 70%,
        rgba(255, 255, 255, 0.85) 70.5%,
        rgba(255, 255, 255, 0.45) 71.5%,
        rgba(255, 255, 255, 0.2) 73%,
        rgba(255, 255, 255, 0.08) 75%,
        rgba(255, 255, 255, 0.03) 78%,
        transparent 82%
      )` : `conic-gradient(
        from var(--beam-angle-${e}),
        transparent 0%, transparent 58%,
        rgba(0, 0, 0, 0.02) 62%,
        rgba(0, 0, 0, 0.08) 65%,
        rgba(0, 0, 0, 0.2) 67%,
        rgba(0, 0, 0, 0.4) 69%,
        rgba(0, 0, 0, 0.6) 70%,
        rgba(0, 0, 0, 0.6) 70.5%,
        rgba(0, 0, 0, 0.4) 71.5%,
        rgba(0, 0, 0, 0.2) 73%,
        rgba(0, 0, 0, 0.08) 75%,
        rgba(0, 0, 0, 0.02) 78%,
        transparent 82%
      )`;
  return `
@property --beam-angle-${e} {
  syntax: "<angle>";
  initial-value: 0deg;
  inherits: true;
}

@property --beam-opacity-${e} {
  syntax: "<number>";
  initial-value: 0;
  inherits: true;
}

[data-beam="${e}"] {
  position: relative;
  border-radius: ${o}px;
  overflow: hidden;
}

[data-beam="${e}"][data-active] {
  animation:
    beam-spin-${e} ${t}s linear infinite,
    beam-fade-in-${e} 0.6s ease forwards;
}

[data-beam="${e}"][data-fading] {
  animation:
    beam-spin-${e} ${t}s linear infinite,
    beam-fade-out-${e} 0.5s ease forwards;
}

[data-beam="${e}"][data-active]::after,
[data-beam="${e}"][data-fading]::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: ${d}px;
  padding: ${r}px;
  clip-path: inset(0 round ${o}px);
  background: ${w},${v};
  -webkit-mask:
    conic-gradient(
      from var(--beam-angle-${e}),
      transparent 0%, transparent 30%,
      rgba(255, 255, 255, 0.1) 36%, rgba(255, 255, 255, 0.35) 44%,
      white 52%, white 80%,
      rgba(255, 255, 255, 0.35) 86%, rgba(255, 255, 255, 0.1) 92%,
      transparent 95%, transparent 100%
    ),
    linear-gradient(#fff 0 0) content-box,
    linear-gradient(#fff 0 0);
  -webkit-mask-composite: source-in, xor;
  mask:
    conic-gradient(
      from var(--beam-angle-${e}),
      transparent 0%, transparent 30%,
      rgba(255, 255, 255, 0.1) 36%, rgba(255, 255, 255, 0.35) 44%,
      white 52%, white 80%,
      rgba(255, 255, 255, 0.35) 86%, rgba(255, 255, 255, 0.1) 92%,
      transparent 95%, transparent 100%
    ),
    linear-gradient(#fff 0 0) content-box,
    linear-gradient(#fff 0 0);
  mask-composite: intersect, exclude;
  pointer-events: none;
  z-index: 2;
  opacity: calc(var(--beam-opacity-${e}) * ${H.toFixed(2)} * var(--beam-stroke-opacity, 1) * var(--beam-strength, 1));
  ${$}
}

[data-beam="${e}"][data-active]::before,
[data-beam="${e}"][data-fading]::before {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: ${o}px;
  background: ${u};
  box-shadow: inset 0 0 9px 1px ${p};
  -webkit-mask-image:
    conic-gradient(
      from var(--beam-angle-${e}),
      transparent 0%, transparent 30%,
      rgba(255, 255, 255, 0.1) 36%, rgba(255, 255, 255, 0.35) 44%,
      white 52%, white 80%,
      rgba(255, 255, 255, 0.35) 86%, rgba(255, 255, 255, 0.1) 92%,
      transparent 95%, transparent 100%
    ),
    linear-gradient(white, transparent 28px, transparent calc(100% - 28px), white),
    linear-gradient(to right, white, transparent 28px, transparent calc(100% - 28px), white);
  -webkit-mask-composite: source-in, source-over;
  mask-image:
    conic-gradient(
      from var(--beam-angle-${e}),
      transparent 0%, transparent 30%,
      rgba(255, 255, 255, 0.1) 36%, rgba(255, 255, 255, 0.35) 44%,
      white 52%, white 80%,
      rgba(255, 255, 255, 0.35) 86%, rgba(255, 255, 255, 0.1) 92%,
      transparent 95%, transparent 100%
    ),
    linear-gradient(white, transparent 28px, transparent calc(100% - 28px), white),
    linear-gradient(to right, white, transparent 28px, transparent calc(100% - 28px), white);
  mask-composite: intersect, add;
  pointer-events: none;
  z-index: 1;
  opacity: calc(var(--beam-opacity-${e}) * ${X.toFixed(2)} * var(--beam-inner-opacity, 1) * var(--beam-strength, 1));
  clip-path: inset(0 round ${o}px);
  ${$}
}

[data-beam="${e}"] [data-beam-bloom] {
  display: none;
  position: absolute;
  inset: 0;
  border-radius: ${d}px;
  clip-path: inset(0 round ${o}px);
  background: ${k};
  -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor;
  mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  mask-composite: exclude;
  padding: ${r}px;
  filter: blur(${R(8, y)}px) brightness(${n.toFixed(2)}) saturate(${l.toFixed(2)});
  pointer-events: none;
  z-index: 3;
  opacity: 0;
}

[data-beam="${e}"][data-active] [data-beam-bloom],
[data-beam="${e}"][data-fading] [data-beam-bloom] {
  display: block;
  opacity: calc(var(--beam-opacity-${e}) * ${O.toFixed(2)} * var(--beam-bloom-opacity, 1) * var(--beam-strength, 1));
}

@keyframes beam-spin-${e} {
  to { --beam-angle-${e}: 360deg; }
}

@keyframes beam-fade-in-${e} {
  to { --beam-opacity-${e}: 1; }
}

@keyframes beam-fade-out-${e} {
  from { --beam-opacity-${e}: 1; }
  to { --beam-opacity-${e}: 0; }
}
${Y}
${N(e)}
`;
}
function po(a) {
  const {
    id: e,
    borderRadius: o,
    borderWidth: r,
    duration: t,
    strokeOpacity: s,
    innerOpacity: i,
    bloomOpacity: c,
    colorVariant: p,
    staticColors: b,
    brightness: g,
    saturation: n,
    hueRange: l,
    theme: f,
    glowSize: W = 1
  } = a, y = f === "dark", d = p === "mono" ? 0.5 : 1, m = (s * d).toFixed(2), H = (i * d).toFixed(2), X = (c * d).toFixed(2), { op: O } = ge("pulse-inner", f, t), $ = R(8, W), Y = g.toFixed(2), x = n.toFixed(2), w = b ? `filter: brightness(${Y}) saturate(${x});` : `filter: hue-rotate(calc(var(--beam-hue-base, 0deg) + var(--beam-hue-${e}))) brightness(${Y}) saturate(${x});`, v = b ? `filter: blur(${$}px) brightness(${Y}) saturate(${x});` : `filter: blur(${$}px) hue-rotate(calc(var(--beam-hue-base, 0deg) + var(--beam-hue-${e}))) brightness(${Y}) saturate(${x});`, u = ao(p, e), k = to(p, e, y), z = Re(eo, p, 1 - O * 0.5);
  return `
${Me(e)}

[data-beam="${e}"] {
  position: relative;
  border-radius: ${o}px;
  overflow: hidden;
  isolation: isolate;
}

[data-beam="${e}"][data-active] {
${ee(e, "beam-fade-in", 0.6)}
}

[data-beam="${e}"][data-fading] {
${ee(e, "beam-fade-out", 0.5)}
}

[data-beam="${e}"][data-active]::after,
[data-beam="${e}"][data-fading]::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: ${o}px;
  padding: ${r}px;
  clip-path: inset(0 round ${o}px);
  background: ${u};
  -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor;
  mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  mask-composite: exclude;
  pointer-events: none;
  z-index: 2;
  will-change: opacity, filter;
  opacity: calc(var(--beam-opacity-${e}) * ${m} * var(--beam-stroke-opacity, 1) * var(--beam-strength, 1));
  ${w}
}

[data-beam="${e}"][data-active]::before,
[data-beam="${e}"][data-fading]::before {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: ${o}px;
  clip-path: inset(0 round ${o}px);
  background: ${k};
  -webkit-mask-image:
    linear-gradient(white, transparent 28px, transparent calc(100% - 28px), white),
    linear-gradient(to right, white, transparent 28px, transparent calc(100% - 28px), white);
  -webkit-mask-composite: source-over;
  mask-image:
    linear-gradient(white, transparent 28px, transparent calc(100% - 28px), white),
    linear-gradient(to right, white, transparent 28px, transparent calc(100% - 28px), white);
  mask-composite: add;
  pointer-events: none;
  z-index: 1;
  will-change: opacity, filter;
  opacity: calc(var(--beam-opacity-${e}) * ${H} * var(--beam-inner-opacity, 1) * var(--beam-strength, 1));
  ${w}
}

[data-beam="${e}"] [data-beam-bloom] {
  display: none;
  position: absolute;
  inset: 0;
  border-radius: ${o}px;
  clip-path: inset(0 round ${o}px);
  background: ${z};
  -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor;
  mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  mask-composite: exclude;
  padding: ${r}px;
  pointer-events: none;
  z-index: 3;
  will-change: opacity;
  opacity: 0;
}

[data-beam="${e}"][data-active] [data-beam-bloom],
[data-beam="${e}"][data-fading] [data-beam-bloom] {
  display: block;
  opacity: calc(var(--beam-opacity-${e}) * ${X} * var(--beam-bloom-opacity, 1) * var(--beam-strength, 1));
  ${v}
}

@keyframes beam-fade-in-${e} { to { --beam-opacity-${e}: 1; } }
@keyframes beam-fade-out-${e} { from { --beam-opacity-${e}: 1; } to { --beam-opacity-${e}: 0; } }
${N(e)}

@media (prefers-reduced-motion: reduce) {
  [data-beam="${e}"][data-active],
  [data-beam="${e}"][data-fading],
  [data-beam="${e}"][data-active]::after,
  [data-beam="${e}"][data-fading]::after,
  [data-beam="${e}"][data-active]::before,
  [data-beam="${e}"][data-fading]::before,
  [data-beam="${e}"][data-active] [data-beam-bloom],
  [data-beam="${e}"][data-fading] [data-beam-bloom] {
    animation: none !important;
  }
}
`;
}
function lo(a) {
  const {
    id: e,
    borderRadius: o,
    duration: r,
    strokeOpacity: t,
    innerOpacity: s,
    bloomOpacity: i,
    colorVariant: c,
    staticColors: p,
    brightness: b,
    saturation: g,
    hueRange: n,
    theme: l,
    hairlineOpacity: f = 0,
    glowSize: W = 1
  } = a, y = l === "dark", d = c === "mono" ? 0.5 : 1, m = (t * d).toFixed(2), H = (s * d).toFixed(2), X = (i * d).toFixed(2), O = y ? "70, 70, 70" : "0, 0, 0", $ = f.toFixed(2), Y = `linear-gradient(rgba(${O}, ${$}), rgba(${O}, ${$}))`, { op: x } = ge("pulse-outside", l, r), w = 0.95, v = 0.9, u = R(y ? 3 : 6, W), k = R(y ? 22.5 : 15, W), z = b.toFixed(2), C = g.toFixed(2), j = p ? `filter: brightness(${z}) saturate(${C});` : `filter: hue-rotate(calc(var(--beam-hue-base, 0deg) + var(--beam-hue-${e}))) brightness(${z}) saturate(${C});`, I = `brightness(var(--beam-glow-brightness, ${z})) saturate(var(--beam-glow-saturate, ${C}))`, re = p ? `filter: blur(var(--beam-core-blur, ${u}px)) ${I};` : `filter: blur(var(--beam-core-blur, ${u}px)) hue-rotate(calc(var(--beam-hue-base, 0deg) + var(--beam-hue-${e}))) ${I};`, ae = p ? `filter: blur(var(--beam-bloom-blur, ${k}px)) ${I};` : `filter: blur(var(--beam-bloom-blur, ${k}px)) hue-rotate(calc(var(--beam-hue-base, 0deg) + var(--beam-hue-${e}))) ${I};`, T = we(Ye, c, e), V = we(Ye, c, e), te = Re(oo, c, 1 - x * 0.5), M = f > 0 ? `${T},
    ${Y}` : T;
  return `
${Me(e)}

[data-beam="${e}"] {
  position: relative;
  border-radius: ${o}px;
  overflow: visible;
  isolation: isolate;
}

[data-beam="${e}"][data-active] {
${ee(e, "beam-fade-in", 0.6)}
}

[data-beam="${e}"][data-fading] {
${ee(e, "beam-fade-out", 0.5)}
}
${f > 0 ? `
/* Idle hairline \u2014 painted above the (opaque) child in the inner 1px edge ring so
   it overlaps a standard inset component border exactly. */
[data-beam="${e}"]::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: ${o}px;
  padding: 1px;
  clip-path: inset(0 round ${o}px);
  background: ${Y};
  -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor;
  mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  mask-composite: exclude;
  pointer-events: none;
  z-index: 2;
}
` : ""}
[data-beam="${e}"][data-active]::after,
[data-beam="${e}"][data-fading]::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: ${o}px;
  padding: 1px;
  clip-path: inset(0 round ${o}px);
  background: ${M};
  -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor;
  mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  mask-composite: exclude;
  pointer-events: none;
  z-index: 2;
  will-change: opacity, filter;
  opacity: calc(var(--beam-opacity-${e}) * ${m} * var(--beam-stroke-opacity, 1) * var(--beam-strength, 1));
  ${j}
}

[data-beam="${e}"][data-active]::before,
[data-beam="${e}"][data-fading]::before {
  content: "";
  position: absolute;
  inset: -10px;
  z-index: -1;
  border-radius: ${o + 10}px;
  background: ${V};
  transform: scale(${w}, ${v});
  pointer-events: none;
  will-change: opacity, filter;
  opacity: calc(var(--beam-opacity-${e}) * ${H} * var(--beam-inner-opacity, 1) * var(--beam-strength, 1));
  ${re}
}

[data-beam="${e}"] [data-beam-bloom] {
  display: none;
  position: absolute;
  inset: -30px;
  z-index: -1;
  border-radius: ${o + 30}px;
  background: ${te};
  transform: scale(${w}, ${v});
  pointer-events: none;
  will-change: transform;
  opacity: 0;
}

[data-beam="${e}"][data-active] [data-beam-bloom],
[data-beam="${e}"][data-fading] [data-beam-bloom] {
  display: block;
  opacity: calc(var(--beam-opacity-${e}) * ${X} * var(--beam-bloom-opacity, 1) * var(--beam-strength, 1));
  ${ae}
}

@keyframes beam-fade-in-${e} { to { --beam-opacity-${e}: 1; } }
@keyframes beam-fade-out-${e} { from { --beam-opacity-${e}: 1; } to { --beam-opacity-${e}: 0; } }
${N(e)}

@media (prefers-reduced-motion: reduce) {
  [data-beam="${e}"][data-active],
  [data-beam="${e}"][data-fading],
  [data-beam="${e}"][data-active]::after,
  [data-beam="${e}"][data-fading]::after,
  [data-beam="${e}"][data-active]::before,
  [data-beam="${e}"][data-fading]::before,
  [data-beam="${e}"][data-active] [data-beam-bloom],
  [data-beam="${e}"][data-fading] [data-beam-bloom] {
    animation: none !important;
  }
}
`;
}
function fo(a) {
  const {
    id: e,
    borderRadius: o,
    borderWidth: r,
    duration: t,
    strokeOpacity: s,
    innerOpacity: i,
    bloomOpacity: c,
    innerShadow: p,
    colorVariant: b,
    staticColors: g,
    brightness: n,
    saturation: l,
    hueRange: f,
    theme: W,
    glowSize: y = 1
  } = a, d = Math.max(0, o - r), m = W === "dark", H = s, X = i, O = c, $ = g ? "" : `animation: beam-hue-shift-${e} 12s ease-in-out infinite;`, Y = g ? "" : `animation: beam-hue-shift-bloom-${e} 8s ease-in-out infinite;`, x = g ? "" : `
@keyframes beam-hue-shift-${e} {
  0% { filter: hue-rotate(calc(var(--beam-hue-base, 0deg) - ${f}deg)) brightness(${n.toFixed(2)}) saturate(${l.toFixed(2)}); }
  50% { filter: hue-rotate(calc(var(--beam-hue-base, 0deg) + ${f}deg)) brightness(${n.toFixed(2)}) saturate(${l.toFixed(2)}); }
  100% { filter: hue-rotate(calc(var(--beam-hue-base, 0deg) - ${f}deg)) brightness(${n.toFixed(2)}) saturate(${l.toFixed(2)}); }
}

@keyframes beam-hue-shift-bloom-${e} {
  0% { filter: blur(${R(8, y)}px) hue-rotate(calc(var(--beam-hue-base, 0deg) - ${f + 10}deg)) brightness(${n.toFixed(2)}) saturate(${l.toFixed(2)}); }
  50% { filter: blur(${R(8, y)}px) hue-rotate(calc(var(--beam-hue-base, 0deg) + ${f + 10}deg)) brightness(${n.toFixed(2)}) saturate(${l.toFixed(2)}); }
  100% { filter: blur(${R(8, y)}px) hue-rotate(calc(var(--beam-hue-base, 0deg) - ${f + 10}deg)) brightness(${n.toFixed(2)}) saturate(${l.toFixed(2)}); }
}`, w = m ? `radial-gradient(
        ellipse calc(24px * var(--beam-w-${e})) calc(28px * var(--beam-h-${e})) at calc(var(--beam-x-${e}) * 100%) calc(100% + 2px),
        rgba(255, 255, 255, 0.38) 0%,
        rgba(255, 255, 255, 0.12) 30%,
        transparent 65%
      )` : `radial-gradient(
        ellipse calc(35px * var(--beam-w-${e})) calc(28px * var(--beam-h-${e})) at calc(var(--beam-x-${e}) * 100%) calc(100% + 2px),
        rgba(0, 0, 0, 0.6) 0%,
        rgba(0, 0, 0, 0.25) 35%,
        transparent 70%
      )`, v = De(b, m, e), u = Ke(b, e), k = Ze(b, m, e), z = b === "mono" ? "filter: blur(6px);" : "";
  return `
@property --beam-x-${e} {
  syntax: "<number>";
  initial-value: 0;
  inherits: true;
}

@property --beam-w-${e} {
  syntax: "<number>";
  initial-value: 1;
  inherits: true;
}

@property --beam-h-${e} {
  syntax: "<number>";
  initial-value: 1;
  inherits: true;
}

@property --beam-spike-${e} {
  syntax: "<number>";
  initial-value: 1;
  inherits: true;
}

@property --beam-spike2-${e} {
  syntax: "<number>";
  initial-value: 1;
  inherits: true;
}

@property --beam-edge-${e} {
  syntax: "<number>";
  initial-value: 1;
  inherits: true;
}

@property --beam-opacity-${e} {
  syntax: "<number>";
  initial-value: 0;
  inherits: true;
}

[data-beam="${e}"] {
  position: relative;
  border-radius: ${o}px;
  overflow: hidden;
}

[data-beam="${e}"][data-active] {
  animation:
    beam-travel-${e} ${t}s linear infinite,
    beam-edge-fade-${e} ${t}s linear infinite,
    beam-breathe-${e} ${(t * 1.3).toFixed(1)}s ease-in-out infinite,
    beam-spike-${e} ${(t * 1.33).toFixed(1)}s ease-in-out infinite,
    beam-spike2-${e} ${(t * 1.7).toFixed(1)}s ease-in-out infinite,
    beam-fade-in-${e} 0.6s ease forwards;
}

[data-beam="${e}"][data-fading] {
  animation:
    beam-travel-${e} ${t}s linear infinite,
    beam-edge-fade-${e} ${t}s linear infinite,
    beam-breathe-${e} ${(t * 1.3).toFixed(1)}s ease-in-out infinite,
    beam-spike-${e} ${(t * 1.33).toFixed(1)}s ease-in-out infinite,
    beam-spike2-${e} ${(t * 1.7).toFixed(1)}s ease-in-out infinite,
    beam-fade-out-${e} 0.5s ease forwards;
}

[data-beam="${e}"][data-active]::after,
[data-beam="${e}"][data-fading]::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: ${d}px;
  padding: ${r}px;
  clip-path: inset(0 round ${o}px);
  background: ${w}, ${v};
  -webkit-mask:
    radial-gradient(
      ellipse calc(78px * var(--beam-w-${e})) calc(60px * var(--beam-h-${e})) at calc(var(--beam-x-${e}) * 100%) 100%,
      white 0%, rgba(255, 255, 255, 0.5) 45%, transparent 100%
    ),
    linear-gradient(#fff 0 0) content-box,
    linear-gradient(#fff 0 0);
  -webkit-mask-composite: source-in, xor;
  mask:
    radial-gradient(
      ellipse calc(78px * var(--beam-w-${e})) calc(60px * var(--beam-h-${e})) at calc(var(--beam-x-${e}) * 100%) 100%,
      white 0%, rgba(255, 255, 255, 0.5) 45%, transparent 100%
    ),
    linear-gradient(#fff 0 0) content-box,
    linear-gradient(#fff 0 0);
  mask-composite: intersect, exclude;
  pointer-events: none;
  z-index: 2;
  opacity: calc(var(--beam-opacity-${e}) * var(--beam-edge-${e}) * ${H.toFixed(2)} * var(--beam-stroke-opacity, 1) * var(--beam-strength, 1));
  ${$}
}

[data-beam="${e}"][data-active]::before,
[data-beam="${e}"][data-fading]::before {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: ${o}px;
  background: ${u};
  box-shadow: inset 0 0 9px 1px ${p};
  -webkit-mask-image:
    radial-gradient(
      ellipse calc(78px * var(--beam-w-${e})) calc(60px * var(--beam-h-${e})) at calc(var(--beam-x-${e}) * 100%) 100%,
      white 0%, rgba(255, 255, 255, 0.5) 45%, transparent 100%
    ),
    linear-gradient(white, transparent 28px, transparent calc(100% - 28px), white),
    linear-gradient(to right, white, transparent 28px, transparent calc(100% - 28px), white);
  -webkit-mask-composite: source-in, source-over;
  mask-image:
    radial-gradient(
      ellipse calc(78px * var(--beam-w-${e})) calc(60px * var(--beam-h-${e})) at calc(var(--beam-x-${e}) * 100%) 100%,
      white 0%, rgba(255, 255, 255, 0.5) 45%, transparent 100%
    ),
    linear-gradient(white, transparent 28px, transparent calc(100% - 28px), white),
    linear-gradient(to right, white, transparent 28px, transparent calc(100% - 28px), white);
  mask-composite: intersect, add;
  pointer-events: none;
  z-index: 1;
  opacity: calc(var(--beam-opacity-${e}) * var(--beam-edge-${e}) * ${X.toFixed(2)} * var(--beam-inner-opacity, 1) * var(--beam-strength, 1));
  clip-path: inset(0 round ${o}px);
  ${$}
}

[data-beam="${e}"] [data-beam-bloom] {
  display: none;
  position: absolute;
  inset: 0;
  border-radius: ${d}px;
  clip-path: inset(0 round ${o}px);
  padding: 0;
  -webkit-mask: radial-gradient(
    ellipse calc(84px * var(--beam-w-${e})) calc(110px * var(--beam-h-${e})) at calc(var(--beam-x-${e}) * 100%) 100%,
    white 0%, rgba(255, 255, 255, 0.5) 35%, transparent 100%
  );
  -webkit-mask-composite: source-over;
  mask: radial-gradient(
    ellipse calc(84px * var(--beam-w-${e})) calc(110px * var(--beam-h-${e})) at calc(var(--beam-x-${e}) * 100%) 100%,
    white 0%, rgba(255, 255, 255, 0.5) 35%, transparent 100%
  );
  mask-composite: add;
  background: ${k};
  ${z}
  pointer-events: none;
  z-index: 3;
  opacity: 0;
}

[data-beam="${e}"][data-active] [data-beam-bloom],
[data-beam="${e}"][data-fading] [data-beam-bloom] {
  display: block;
  opacity: calc(var(--beam-opacity-${e}) * var(--beam-edge-${e}) * ${O.toFixed(2)} * var(--beam-bloom-opacity, 1) * var(--beam-strength, 1));
  ${Y}
}

@keyframes beam-travel-${e} {
  0%   { --beam-x-${e}: 0.06;  --beam-w-${e}: 0.5; }
  10%  { --beam-x-${e}: 0.15;  --beam-w-${e}: 0.8; }
  20%  { --beam-x-${e}: 0.25;  --beam-w-${e}: 1.1; }
  30%  { --beam-x-${e}: 0.35;  --beam-w-${e}: 1.3; }
  40%  { --beam-x-${e}: 0.44;  --beam-w-${e}: 1.45; }
  50%  { --beam-x-${e}: 0.5;   --beam-w-${e}: 1.5; }
  60%  { --beam-x-${e}: 0.56;  --beam-w-${e}: 1.45; }
  70%  { --beam-x-${e}: 0.65;  --beam-w-${e}: 1.3; }
  80%  { --beam-x-${e}: 0.75;  --beam-w-${e}: 1.1; }
  90%  { --beam-x-${e}: 0.85;  --beam-w-${e}: 0.8; }
  100% { --beam-x-${e}: 0.94;  --beam-w-${e}: 0.5; }
}

@keyframes beam-edge-fade-${e} {
  0%    { --beam-edge-${e}: 0; }
  12.5% { --beam-edge-${e}: 0; }
  32.5% { --beam-edge-${e}: 1; }
  67.5% { --beam-edge-${e}: 1; }
  87.5% { --beam-edge-${e}: 0; }
  100%  { --beam-edge-${e}: 0; }
}

@keyframes beam-breathe-${e} {
  0%, 100% { --beam-h-${e}: 0.8; }
  25%      { --beam-h-${e}: 1.25; }
  55%      { --beam-h-${e}: 0.85; }
  80%      { --beam-h-${e}: 1.3; }
}

@keyframes beam-spike-${e} {
  0%   { --beam-spike-${e}: 0.8; }
  25%  { --beam-spike-${e}: 1.3; }
  50%  { --beam-spike-${e}: 0.9; }
  75%  { --beam-spike-${e}: 1.4; }
  100% { --beam-spike-${e}: 0.8; }
}

@keyframes beam-spike2-${e} {
  0%   { --beam-spike2-${e}: 1.2; }
  25%  { --beam-spike2-${e}: 0.7; }
  50%  { --beam-spike2-${e}: 1.4; }
  75%  { --beam-spike2-${e}: 0.8; }
  100% { --beam-spike2-${e}: 1.2; }
}

@keyframes beam-fade-in-${e} {
  to { --beam-opacity-${e}: 1; }
}

@keyframes beam-fade-out-${e} {
  from { --beam-opacity-${e}: 1; }
  to { --beam-opacity-${e}: 0; }
}
${x}
${N(e)}
`;
}
var oe = /* @__PURE__ */ new Set();
var _ = null;
var le = 0;
var go = 1e3 / 30 - 2;
var mo = Math.PI * 2;
function Oe(a) {
  return (1 - Math.cos(mo * a)) / 2;
}
function qe(a) {
  if (_ = requestAnimationFrame(qe), a - le < go) return;
  le = a;
  const e = a / 1e3;
  oe.forEach(({ el: o, config: r }) => {
    for (const t of r.oscillators) {
      const s = (e - t.delay) / t.period, i = t.a + (t.b - t.a) * Oe(s);
      o.style.setProperty(
        t.prop,
        t.unit === "px" ? `${i.toFixed(2)}px` : i.toFixed(4)
      );
    }
    if (r.hue) {
      const { prop: t, range: s, period: i, continuous: c } = r.hue, p = c ? e / i % 1 * s : -s + 2 * s * Oe(e / i);
      o.style.setProperty(t, `${p.toFixed(2)}deg`);
    }
  });
}
function xo() {
  _ == null && (le = 0, _ = requestAnimationFrame(qe));
}
function $o() {
  oe.size === 0 && _ != null && (cancelAnimationFrame(_), _ = null);
}
function zo(a, e) {
  const o = { el: a, config: e };
  return oe.add(o), xo(), () => {
    oe.delete(o), $o();
  };
}
function uo() {
  const [a, e] = (0, import_react.useState)(() => typeof window > "u" || window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  return (0, import_react.useEffect)(() => {
    if (typeof window > "u") return;
    const o = window.matchMedia("(prefers-color-scheme: dark)"), r = (t) => {
      e(t.matches ? "dark" : "light");
    };
    return o.addEventListener("change", r), () => o.removeEventListener("change", r);
  }, []), a;
}
function ho(a, e) {
  return a === "auto" ? e : a;
}
var Wo = (0, import_react.forwardRef)(
  function({
    children: e,
    size: o = "md",
    colorVariant: r = "colorful",
    theme: t = "dark",
    staticColors: s = false,
    duration: i,
    active: c = true,
    borderRadius: p,
    brightness: b,
    saturation: g,
    hueRange: n = 30,
    glowSize: l = 1,
    strength: f = 1,
    className: W,
    style: y,
    css: d,
    onActivate: m,
    onDeactivate: H,
    onAnimationEnd: X,
    ...O
  }, $) {
    const x = (0, import_react.useId)().replace(/:/g, "-"), w = uo(), v = (0, import_react.useRef)(null), [u, k] = (0, import_react.useState)(c), [z, C] = (0, import_react.useState)(false), [j, I] = (0, import_react.useState)(true), [re, ae] = (0, import_react.useState)(null), [T, V] = (0, import_react.useState)({ x: 1, y: 1 });
    (0, import_react.useEffect)(() => {
      if (p != null) return;
      const h = v.current;
      if (!h) return;
      const S = () => {
        const B = h.firstElementChild;
        if (!B) return;
        const ce = getComputedStyle(B), P = parseFloat(ce.borderTopLeftRadius);
        !isNaN(P) && P > 0 && ae(P);
      };
      S();
      const L = new MutationObserver(S);
      return L.observe(h, { childList: true, subtree: false }), () => L.disconnect();
    }, [p, e]), (0, import_react.useEffect)(() => {
      c && !u && !z ? k(true) : !c && u && !z && C(true);
    }, [c, u, z]), (0, import_react.useEffect)(() => {
      const h = v.current;
      if (!h || typeof IntersectionObserver > "u") return;
      const S = new IntersectionObserver(
        (L) => {
          for (const B of L) I(B.isIntersecting);
        },
        // Start animating slightly before the element scrolls into view.
        { rootMargin: "256px" }
      );
      return S.observe(h), () => S.disconnect();
    }, []), (0, import_react.useEffect)(() => {
      if (o !== "pulse-outside") {
        V({ x: 1, y: 1 });
        return;
      }
      const h = v.current;
      if (!h) return;
      const S = 350, L = 140, B = 0.35, ce = 4, P = (Q) => Math.max(B, Math.min(ce, Q)), ze = () => {
        const Q = h.firstElementChild;
        if (!Q) return;
        const Z = Q.getBoundingClientRect();
        if (!Z.width || !Z.height) return;
        const ye = +P(Z.width / S).toFixed(3), ke = +P(Z.height / L).toFixed(3);
        V((be) => be.x === ye && be.y === ke ? be : { x: ye, y: ke });
      };
      if (ze(), typeof ResizeObserver > "u") return;
      const ue = h.firstElementChild;
      if (!ue) return;
      const he = new ResizeObserver(ze);
      return he.observe(ue), () => he.disconnect();
    }, [o, e]);
    const te = (0, import_react.useCallback)(
      (h) => {
        const S = h.animationName;
        S.includes("fade-out") ? (k(false), C(false), H == null || H()) : S.includes("fade-in") && (m == null || m()), X == null || X(h);
      },
      [m, H, X]
    ), M = ho(t, w), F = pe[o][M], se = Ee[o], ie = o === "pulse-inner" || o === "pulse-outside", de = p ?? re ?? se.borderRadius, D = i ?? (o === "line" ? 3.1 : ie ? 2.3 : 1.96), me = g ?? F.saturation, xe = b ?? F.brightness ?? 1.3, U = o === "line" ? Math.min(n, 13) : n, K = r === "mono" ? true : s, $e = (0, import_react.useMemo)(
      () => no({
        id: x,
        borderRadius: de,
        borderWidth: se.borderWidth,
        duration: D,
        strokeOpacity: F.strokeOpacity,
        innerOpacity: F.innerOpacity,
        bloomOpacity: F.bloomOpacity,
        innerShadow: F.innerShadow,
        size: o,
        colorVariant: r,
        staticColors: K,
        brightness: xe,
        saturation: me,
        hueRange: U,
        theme: M,
        hairlineOpacity: F.hairlineOpacity,
        glowSize: l
      }),
      [
        x,
        de,
        se.borderWidth,
        D,
        F.strokeOpacity,
        F.innerOpacity,
        F.bloomOpacity,
        F.innerShadow,
        F.hairlineOpacity,
        o,
        r,
        K,
        xe,
        me,
        U,
        l,
        M
      ]
    ), ne = (0, import_react.useMemo)(
      () => ie ? io(o, M, D, U, K, x) : null,
      [ie, o, M, D, U, K, x]
    );
    (0, import_react.useEffect)(() => {
      var S;
      if (!ne || !(u || z) || !j) return;
      const h = v.current;
      if (h && !(typeof window < "u" && ((S = window.matchMedia) != null && S.call(window, "(prefers-reduced-motion: reduce)").matches)))
        return zo(h, ne);
    }, [ne, u, z, j]);
    const Ge = (0, import_react.useCallback)(
      (h) => {
        v.current = h, typeof $ == "function" ? $(h) : $ && ($.current = h);
      },
      [$]
    ), Ce = {
      ...y ?? {},
      "--beam-strength": Math.max(0, Math.min(1, f)),
      ...o === "pulse-outside" ? { "--pulse-glow-sx": T.x, "--pulse-glow-sy": T.y } : {}
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("style", { children: d ? `${$e}
${d.split("{id}").join(x)}` : $e }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
        "div",
        {
          ...O,
          ref: Ge,
          "data-beam": x,
          "data-active": u && !z ? "" : void 0,
          "data-fading": z ? "" : void 0,
          "data-paused": u && !z && !j ? "" : void 0,
          className: W,
          style: Ce,
          onAnimationEnd: te,
          children: [
            e,
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { "data-beam-bloom": true })
          ]
        }
      )
    ] });
  }
);

// src/client/locales.ts
var NS = "reasoning-effort";
var zh = {
  "settings.palette.label": "\u914D\u8272",
  "settings.palette.close": "\u6536\u8D77\u914D\u8272",
  "team.short": "\u56E2\u961F",
  "nav.prev": "\u4E0A\u4E00\u9875",
  "nav.next": "\u4E0B\u4E00\u9875",
  "nav.back": "\u8FD4\u56DE",
  "model.search": "\u641C\u7D22\u6A21\u578B\u6216\u63D0\u4F9B\u65B9",
  "model.empty": "\u6CA1\u6709\u5339\u914D\u7684\u6A21\u578B",
  "level.off": "Off",
  "level.minimal": "Minimal",
  "level.low": "Low",
  "level.medium": "Medium",
  "level.high": "High",
  "level.xhigh": "XHigh",
  "level.ultra": "Ultra",
  "level.none": "None",
  "palette.upstream": "\u9ED8\u8BA4\u84DD",
  "palette.violet": "\u7D2B",
  "palette.ice": "\u51B0\u84DD",
  "palette.cyan": "\u9752\u78A7",
  "palette.green": "\u7FE0\u7EFF",
  "palette.amber": "\u6A59\u91D1",
  "palette.rose": "\u54C1\u7EA2",
  "effort.invalid": "{effort}\uFF08\u5DF2\u5931\u6548\uFF09",
  "effort.reselect": "\u5F53\u524D\u6863\u4F4D {effort} \u5DF2\u4E0D\u53D7\u652F\u6301\uFF0C\u8BF7\u91CD\u65B0\u9009\u62E9\uFF1B\u539F\u9009\u62E9\u5C1A\u672A\u66F4\u6539\u3002",
  "effort.use": "\u9009\u62E9 {effort}",
  "effort.label": "\u601D\u8003\u6DF1\u5EA6",
  "team.toggle": "\u542F\u7528\u667A\u80FD\u4F53\u56E2\u961F\u534F\u4F5C",
  "team.help": "\u901A\u8FC7\u5171\u4EAB\u4EFB\u52A1\u677F\u534F\u8C03\u591A\u4E2A\u667A\u80FD\u4F53\uFF0C\u53EF\u80FD\u589E\u52A0 token \u7528\u91CF\u3002",
  "team.failed": "\u56E2\u961F\u534F\u4F5C\u8BBE\u7F6E\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5\u3002{message}",
  "team.disableTitle": "\u786E\u8BA4\u505C\u7528\u667A\u80FD\u4F53\u56E2\u961F\u534F\u4F5C\uFF1F",
  "team.disableNotice": "\u505C\u7528\u540E\u5C06\u505C\u6B62\u5171\u4EAB\u4EFB\u52A1\u5DE5\u5177\u548C\u56E2\u961F\u534F\u8C03\uFF0C\u53EF\u80FD\u5F71\u54CD\u5F53\u524D\u4EFB\u52A1\u548C\u7F13\u5B58\u590D\u7528\uFF0C\u5E76\u589E\u52A0\u540E\u7EED token \u5F00\u9500\u3002",
  "team.disable": "\u786E\u8BA4\u505C\u7528",
  "team.cancel": "\u53D6\u6D88",
  "team.close": "\u5173\u95ED",
  "budget.label": "\u4E0A\u4E0B\u6587\u9884\u7B97",
  "budget.auto": "\u81EA\u52A8",
  "budget.max": "\u6700\u5927",
  "budget.limited": "\u5F53\u524D\u4E0A\u9650 {tokens}",
  "budget.back": "\u8FD4\u56DE\u6A21\u578B\u83DC\u5355",
  "budget.effective": "\u5B9E\u9645\u9608\u503C\u4E3A {tokens} Token\u3002",
  "budget.unknown": "\u5BB9\u91CF\u5F85\u786E\u8BA4",
  "budget.failed": "\u4FDD\u5B58\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5",
  "budget.help": "\u81EA\u52A8\u8DDF\u968F\u4E0A\u4E0B\u6587\u7BA1\u7406\u8BBE\u7F6E\u3002\u6700\u5927\u4F1A\u6263\u9664\u56DE\u7B54\u548C\u5B89\u5168\u9884\u7559\u3002\u5F53\u524D\u4F1A\u8BDD\u6309\u6A21\u578B\u5206\u522B\u8BB0\u4F4F\u9009\u62E9\u3002",
  "effort.actual": "\u5B9E\u9645 {effort}",
  "effort.faster": "Faster",
  "effort.smarter": "Smarter",
  "settings.palette.custom": "\u81EA\u5B9A\u4E49\u989C\u8272",
  "effort.choicesChanged": "\u6A21\u578B\u6216\u53EF\u7528\u6863\u4F4D\u5DF2\u53D8\u5316\uFF0C\u8BF7\u91CD\u65B0\u9009\u62E9\u3002",
  "effort.title": "\u63A8\u7406\u5F3A\u5EA6 \xB7 {effort}",
  "effort.failed": "\u63A8\u7406\u5F3A\u5EA6\u8BBE\u7F6E\u5931\u8D25\uFF1A{error}",
  "effort.unavailable": "\u5F53\u524D\u6A21\u578B\u672A\u63D0\u4F9B\u63A8\u7406\u5F3A\u5EA6\u6863\u4F4D",
  "model.defaultEffort": "\u9ED8\u8BA4",
  "model.select": "\u9009\u62E9\u6A21\u578B",
  "model.aria": "\u6A21\u578B {model}\uFF0C\u63A8\u7406\u5F3A\u5EA6 {effort}",
  "model.menuAria": "\u6A21\u578B\u4E0E\u63A8\u7406\u5F3A\u5EA6",
  "model.loading": "\u6B63\u5728\u52A0\u8F7D\u6A21\u578B\u2026",
  "model.none": "\u6CA1\u6709\u53EF\u7528\u6A21\u578B",
  "guidance.noLevels": "\u6682\u65E0\u6863\u4F4D",
  "guidance.levelMismatch": "\u6863\u4F4D\u4E0D\u7B26",
  "guidance.mismatch": "\u6863\u4F4D\u58F0\u660E\u4E0E\u77E5\u8BC6\u5E93\u4E0D\u4E00\u81F4",
  "guidance.matched": "\u77E5\u8BC6\u5E93\u8BB0\u5F55\u8BE5\u6A21\u578B\u652F\u6301 {expected}\uFF0C\u76EE\u5F55\u5F53\u524D\u4E3A {current}\u3002{note}",
  "guidance.unmatched": "\u76EE\u5F55\u5F53\u524D\u4E3A {current}\u3002{note}",
  "guidance.paste": "\u8981\u7C98\u8D34\u7684\u5185\u5BB9",
  "guidance.step1.open": "1. \u6253\u5F00 ",
  "guidance.step1.path": "\uFF08{path}\uFF09",
  "guidance.step1.find": "\uFF0C\u5728 ",
  "guidance.step1.list": " \u5217\u8868\u91CC\u627E\u5230 ",
  "guidance.step1.end": "\uFF1B",
  "guidance.step2.replacePrefix": "2. \u628A\u539F\u6709 ",
  "guidance.step2.replaceSuffix": " \u6761\u76EE\u6574\u4F53\u66FF\u6362\u4E3A\u590D\u5236\u7684\u5185\u5BB9\uFF0C\u4FDD\u7559\u5176\u4ED6\u914D\u7F6E\uFF1B",
  "guidance.step2.insertPrefix": "2. \u8BE5\u884C\u672B\u5C3E\u56DE\u8F66\uFF0C\u7C98\u8D34\u4E0A\u9762\u590D\u5236\u7684\u5185\u5BB9\uFF08\u7F29\u8FDB\u4E0E ",
  "guidance.step2.insertSuffix": " \u5DEE 2 \u4E2A\u7A7A\u683C\uFF09\uFF1B",
  "guidance.step3": "3. \u4FDD\u5B58\u540E\u81EA\u52A8\u751F\u6548\uFF1B\u6ED1\u5757\u672A\u51FA\u73B0\u5219\u91CD\u542F Web Host \u5E76\u5237\u65B0\u9875\u9762\u3002",
  "guidance.copied": "\u5DF2\u590D\u5236 \u2713",
  "guidance.copyFailed": "\u5931\u8D25\uFF0C\u91CD\u8BD5",
  "guidance.copy": "\u590D\u5236\u5B57\u6BB5",
  "guidance.collapse": "\u6536\u8D77",
  "guidance.checking": "\u68C0\u6D4B\u4E2D\u2026",
  "guidance.open": "\u67E5\u770B\u6307\u5F15",
  "guidance.unavailable": "\u6863\u4F4D\u6307\u5F15\u4E0D\u53EF\u7528\uFF1A\u4E0E Host \u7684 RPC \u901A\u9053\u6CA1\u6709\u5EFA\u7ACB\uFF0C\u65E0\u6CD5\u8BCA\u65AD\u5F53\u524D\u6A21\u578B\uFF08Host \u534A\u672A\u6CE8\u518C\u901A\u9053\u6216\u8FDE\u63A5\u5DF2\u65AD\u5F00\uFF09\u3002",
  "guidance.howto": "\u6309\u7AEF\u70B9\u7684\u5B9E\u9645\u60C5\u51B5\u586B\uFF1A\u952E\u662F DSH \u6863\u4F4D\uFF08off / minimal / low / medium / high / xhigh / max\uFF09\uFF0C\u503C\u662F\u7AEF\u70B9\u81EA\u5DF1\u63A5\u53D7\u7684\u5199\u6CD5\uFF1B\u6CA1\u5199\u7684\u6863\u4F4D\u89C6\u4E3A\u4E0D\u652F\u6301\u3002\u7AEF\u70B9\u6587\u6863\u6216\u5B83\u7684\u6A21\u578B\u5217\u8868\u901A\u5E38\u4F1A\u5217\u51FA\u63A5\u53D7\u7684\u53D6\u503C\u3002",
  "guidance.switch.intro": "\u53EA\u5728\u7AEF\u70B9\u9700\u8981\u65F6\u624D\u5199 compat\uFF08\u4E0E reasoningEfforts \u5E73\u7EA7\uFF09\uFF1A",
  "guidance.switch.thinkingFormat": '\u7AEF\u70B9\u8981\u5148\u5F00\u601D\u8003\u5F00\u5173\u624D\u8BA4\u5F3A\u5EA6 \u2192 thinkingFormat: "qwen"\uFF08\u53D1 enable_thinking\uFF09/ "zai" / "deepseek"',
  "guidance.switch.reasoningEffort": "\u7AEF\u70B9\u4E0D\u63A5\u53D7 reasoning_effort \u2192 supportsReasoningEffort: false",
  "guidance.switch.developerRole": "\u8BF7\u6C42\u8FD4\u56DE 400 invalid_parameter_error \u2192 supportsDeveloperRole: false",
  "guidance.switch.replay": "\u56DE\u653E\u5386\u53F2\u6D88\u606F\u62A5\u9519 \u2192 requiresReasoningContentOnAssistantMessages: true",
  "agent.copy": "\u590D\u5236\u7ED9 Agent",
  "agent.intro": "\u8BF7\u8865\u5168\u8FD9\u4E2A\u6A21\u578B\u7684\u63A8\u7406\u6863\u4F4D\u58F0\u660E\u3002",
  "agent.factsHeading": "## \u76EE\u6807",
  "agent.facts": "- \u6A21\u578B\uFF1A{provider} / {model}\n- \u914D\u7F6E\uFF1A{path}\n- \u4F4D\u7F6E\uFF1A{entryPath}\uFF08{entryLine}\uFF09\n- \u5F53\u524D\u6863\u4F4D\uFF1A{current}\n- \u53C2\u8003\u6863\u4F4D\uFF1A{expected}",
  "agent.warningLine": "- \u7AEF\u70B9\u63D0\u793A\uFF1A{warning}",
  "agent.snippetHeading": "\u5EFA\u8BAE\u7247\u6BB5\uFF08\u53D6\u503C\u9700\u6838\u5B9E\uFF09",
  "knowledge.glm52": "GLM-5.2 \u539F\u751F\u6863\u4F4D minimal / low / medium / high\uFF08\u667A\u8C31 z.ai \u6DF1\u5EA6\u601D\u8003\u6587\u6863\uFF09\uFF1B\u963F\u91CC\u4E91\u767E\u70BC OpenAI \u517C\u5BB9\u7AEF\u70B9\u5B9E\u6D4B\u63A5\u53D7\u8FD9\u4E9B\u53D6\u503C\u3002",
  "knowledge.kimiK3": "Kimi K3 \u5B98\u65B9\u6863\u4F4D low / high / max\uFF08Moonshot \u601D\u8003\u529B\u5EA6\u6587\u6863\uFF09\uFF0C\u4E0E pi-ai \u76EE\u5F55 moonshotai \u6761\u76EE\u4E00\u81F4\u3002",
  "knowledge.unknown": "\u77E5\u8BC6\u5E93\u6CA1\u6709\u6536\u5F55\u8FD9\u4E2A\u6A21\u578B\uFF0C\u4E0B\u9762\u662F\u53EF\u76F4\u63A5\u4FEE\u6539\u7684\u901A\u7528\u6A21\u677F\u3002",
  "warning.developerRole": "\u8FD9\u4E2A\u8DEF\u7531\u7684\u7AEF\u70B9\u662F OpenAI \u517C\u5BB9\u7F51\u5173\uFF1Api-ai \u4F1A\u628A\u5B83\u5F53\u6210\u6807\u51C6 OpenAI\uFF0C\u5BF9\u542F\u7528\u4E86\u63A8\u7406\u7684\u6A21\u578B\u7528 developer \u89D2\u8272\u53D1\u9001\u7CFB\u7EDF\u63D0\u793A\uFF0C\u90E8\u5206\u7F51\u5173\u4F1A\u4EE5 400\uFF08invalid_parameter_error\uFF09\u62D2\u7EDD\u3002\u7ED9\u8BE5\u8DEF\u7531\u52A0 compat.supportsDeveloperRole: false \u5373\u53EF\u6539\u53D1 system\u3002",
  "yaml.keyComment": "\u952E = DSH \u6863\u4F4D\u4F53\u7CFB\uFF08off/minimal/low/medium/high/xhigh/max\uFF09",
  "yaml.valueComment": "\u503C = \u7AEF\u70B9\u81EA\u5DF1\u7684\u5199\u6CD5\uFF1B\u6CA1\u5199\u7684\u6863\u4F4D\u89C6\u4E3A\u4E0D\u652F\u6301",
  "models.automatic": "\u81EA\u52A8\u8BC6\u522B",
  "models.title": "\u601D\u8003\u8BBE\u7F6E",
  "models.mode": "\u601D\u8003\u7B49\u7EA7",
  "models.inherit": "\u81EA\u52A8",
  "models.disabled": "\u5173\u95ED",
  "models.custom": "\u81EA\u5B9A\u4E49",
  "models.maximum": "\u6700\u9AD8\u6863\u4F4D",
  "models.invalid": "\u6A21\u578B\u6863\u4F4D\u6682\u4E0D\u53EF\u7528\uFF0C\u8BF7\u91CD\u65B0\u83B7\u53D6\u6A21\u578B\u76EE\u5F55\u3002",
  "settings.effort.title": "\u63A8\u7406\u5F3A\u5EA6\u6ED1\u5757",
  "settings.effort.description": "\u6863\u4F4D\u968F\u5F53\u524D\u6A21\u578B\u81EA\u52A8\u8C03\u6574",
  "settings.effort.aria": "\u542F\u7528\u63A8\u7406\u5F3A\u5EA6\u6ED1\u5757",
  "settings.style.title": "\u663E\u793A\u98CE\u683C",
  "settings.style.beam": "\u5706\u70B9\u6D41\u5149",
  "settings.style.particles": "\u65B9\u5757\u7C92\u5B50",
  "settings.palette.title": "\u6ED1\u5757\u989C\u8272",
  "settings.palette.description": "\u7528\u4E8E\u601D\u8003\u6DF1\u5EA6\u6ED1\u8F68\u3002",
  "settings.palette.aria": "\u9009\u62E9\u6ED1\u5757\u914D\u8272",
  "settings.enabled": "\u542F\u7528",
  "settings.disabled": "\u505C\u7528"
};
var en = {
  "effort.invalid": "{effort} (unavailable)",
  "effort.reselect": "Effort {effort} is no longer supported. Choose again; the saved selection has not changed.",
  "effort.use": "Select {effort}",
  /* English uses the same labels; only the surrounding copy differs. */
  "settings.palette.label": "Colour",
  "settings.palette.close": "Close colours",
  "team.short": "Team",
  "nav.prev": "Previous page",
  "nav.next": "Next page",
  "nav.back": "Back",
  "model.search": "Find model or provider",
  "model.empty": "No matching models",
  "level.off": "Off",
  "level.minimal": "Minimal",
  "level.low": "Low",
  "level.medium": "Medium",
  "level.high": "High",
  "level.xhigh": "XHigh",
  "level.ultra": "Ultra",
  "level.none": "None",
  "palette.upstream": "Default blue",
  "palette.violet": "Violet",
  "palette.ice": "Ice blue",
  "palette.cyan": "Teal",
  "palette.green": "Green",
  "palette.amber": "Amber",
  "palette.rose": "Rose",
  "effort.label": "Thinking depth",
  "team.toggle": "Enable agent teamwork",
  "team.help": "Coordinate agents through a shared task board. This can increase token usage.",
  "team.failed": "Could not change agent teamwork. Try again. {message}",
  "team.disableTitle": "Disable agent teamwork?",
  "team.disableNotice": "Turning this off stops shared task tools and team coordination. It can affect the current task and cache reuse and increase token usage.",
  "team.disable": "Disable teamwork",
  "team.cancel": "Cancel",
  "team.close": "Close",
  "budget.label": "Context budget",
  "budget.auto": "Auto",
  "budget.max": "Max",
  "budget.limited": "Limited to {tokens}",
  "budget.back": "Back to model menu",
  "budget.effective": "Effective threshold is {tokens} tokens.",
  "budget.unknown": "Capacity unavailable",
  "budget.failed": "Save failed. Try again.",
  "budget.help": "Auto follows Context Manager. Max leaves room for output and a safety margin. This session remembers a separate choice for each model.",
  "effort.actual": "Actual {effort}",
  "effort.faster": "Faster",
  "effort.smarter": "Smarter",
  "settings.palette.custom": "Custom colour",
  "effort.choicesChanged": "The model or its available levels changed. Choose a level again.",
  "effort.title": "Reasoning effort \xB7 {effort}",
  "effort.failed": "Failed to set reasoning effort: {error}",
  "effort.unavailable": "The current model does not provide reasoning-effort levels",
  "model.defaultEffort": "Default",
  "model.select": "Select model",
  "model.aria": "Model {model}, reasoning effort {effort}",
  "model.menuAria": "Model and reasoning effort",
  "model.loading": "Loading models\u2026",
  "model.none": "No models available",
  "guidance.noLevels": "No levels",
  "guidance.levelMismatch": "Mismatch",
  "guidance.mismatch": "Level declaration does not match the knowledge base",
  "guidance.matched": "The knowledge base records this model as supporting {expected}, but the directory currently shows {current}. {note}",
  "guidance.unmatched": "The directory currently shows {current}. {note}",
  "guidance.paste": "Content to paste",
  "guidance.step1.open": "1. Open ",
  "guidance.step1.path": " ({path})",
  "guidance.step1.find": "; in ",
  "guidance.step1.list": ", find ",
  "guidance.step1.end": ".",
  "guidance.step2.replacePrefix": "2. Replace the existing ",
  "guidance.step2.replaceSuffix": " entry with the copied content; preserve other configuration.",
  "guidance.step2.insertPrefix": "2. Press Enter at the end of that line and paste the copied content (indent the pasted block 2 spaces beyond ",
  "guidance.step2.insertSuffix": ").",
  "guidance.step3": "3. Takes effect automatically after saving; if the slider does not appear, restart the Web Host and refresh the page.",
  "guidance.copied": "Copied \u2713",
  "guidance.copyFailed": "Failed. Retry",
  "guidance.copy": "Copy fields",
  "guidance.collapse": "Collapse",
  "guidance.checking": "Checking\u2026",
  "guidance.open": "View guide",
  "guidance.unavailable": "Level guidance is unavailable: no RPC channel to the Host, so this model cannot be diagnosed (the Host half registered no channel, or the connection dropped).",
  "guidance.howto": "Fill this in from what the endpoint actually accepts: each key is a DSH level (off / minimal / low / medium / high / xhigh / max) and each value is the spelling that endpoint uses; a level you leave out counts as unsupported. The endpoint documentation or its model listing usually names the values it takes.",
  "guidance.switch.intro": "Write compat (beside reasoningEfforts) only when the endpoint needs it:",
  "guidance.switch.thinkingFormat": 'the endpoint needs its thinking switch turned on before it accepts an effort \u2192 thinkingFormat: "qwen" (sends enable_thinking) / "zai" / "deepseek"',
  "guidance.switch.reasoningEffort": "the endpoint does not accept reasoning_effort \u2192 supportsReasoningEffort: false",
  "guidance.switch.developerRole": "a request fails with 400 invalid_parameter_error \u2192 supportsDeveloperRole: false",
  "guidance.switch.replay": "replaying history fails \u2192 requiresReasoningContentOnAssistantMessages: true",
  "agent.copy": "Copy to agent",
  "agent.intro": "Complete the reasoning-effort declaration for this model.",
  "agent.factsHeading": "## Target",
  "agent.facts": "- Model: {provider} / {model}\n- Config: {path}\n- Location: {entryPath} ({entryLine})\n- Current levels: {current}\n- Reference levels: {expected}",
  "agent.warningLine": "- endpoint caveat: {warning}",
  "agent.snippetHeading": "Suggested snippet (verify values)",
  "knowledge.glm52": "GLM-5.2 native levels minimal / low / medium / high (Zhipu z.ai deep-thinking docs); the Aliyun Bailian OpenAI-compatible endpoint accepts these values in practice.",
  "knowledge.kimiK3": "Kimi K3 official levels low / high / max (Moonshot thinking-effort docs), consistent with the pi-ai catalog moonshotai entry.",
  "knowledge.unknown": "The knowledge base does not list this model; the template below is ready to edit.",
  "warning.developerRole": "This route is an OpenAI-compatible gateway: pi-ai treats it as standard OpenAI and sends the system prompt with the developer role for models with reasoning enabled, which some gateways reject with a 400 (invalid_parameter_error). Add compat.supportsDeveloperRole: false to the route to send system instead.",
  "yaml.keyComment": "key = DSH level system (off/minimal/low/medium/high/xhigh/max)",
  "yaml.valueComment": "value = the spelling that endpoint uses; a level you leave out counts as unsupported",
  "models.automatic": "Auto",
  "models.title": "Reasoning settings",
  "models.mode": "Reasoning",
  "models.inherit": "Auto",
  "models.disabled": "Off",
  "models.custom": "Custom",
  "models.maximum": "Maximum level",
  "models.invalid": "Model reasoning levels are unavailable. Refresh the model catalog.",
  "settings.effort.title": "Reasoning effort slider",
  "settings.effort.description": "Levels follow the current model.",
  "settings.effort.aria": "Enable reasoning effort slider",
  "settings.style.title": "Slider style",
  "settings.style.beam": "Dot glow",
  "settings.style.particles": "Pixel block",
  "settings.palette.title": "Slider colour",
  "settings.palette.description": "Applies to the depth slider track.",
  "settings.palette.aria": "Choose the thinking slider colour",
  "settings.enabled": "Enabled",
  "settings.disabled": "Disabled"
};

// src/client/styles.ts
var BEAM_CSS = `
[data-beam="{id}"][data-fading][data-re-lit] { animation-duration: 1ms; }
@media (prefers-reduced-motion: reduce) {
  [data-beam="{id}"][data-active] { --beam-opacity-{id}: 1; }
  [data-beam="{id}"][data-fading] { animation: beam-fade-out-{id} 1ms step-start forwards !important; }
}
`;
var CSS = `
:is(.re-settings, .re-model-reasoning, .re-model-root) {
  --sz-16: 16px;
  --sz-24: 24px;
  --sz-32: 32px;
  --sz-40: 40px;
  --sp-0: 0px;
  --sp-4: 4px;
  --sp-8: 8px;
  --sp-12: 12px;
  --sp-16: 16px;
  --sp-24: 24px;
  --sp-32: 32px;
  --r-seg: calc(var(--sz-32) / 2);
  --r-inner: max(0px, calc(var(--r-seg) - var(--sp-4)));
  --ico-first-label: calc((var(--sz-24) - var(--sz-16)) / 2);
  --re-ink: var(--dsw-alias-label-primary);
  --re-muted: var(--dsw-alias-label-secondary);
  --re-quiet: var(--dsw-alias-label-tertiary);
  --re-line: var(--dsw-alias-border-l1);
  --re-base: var(--dsw-alias-bg-layer-1);
  --re-group-bg: color-mix(in srgb, var(--dsw-alias-bg-module-platform, var(--dsw-alias-fill-tertiary)) 45%, var(--re-base));
  --re-fill: color-mix(in srgb, var(--re-ink) 6%, transparent);
  --re-hairline: color-mix(in srgb, var(--re-ink) 5%, transparent);
  box-sizing: border-box;
  min-width: 0;
  color: var(--re-ink);
  font: inherit;
  font-size: 13px;
  line-height: 20px;
  text-align: start;
}
:is(.re-settings, .re-model-reasoning, .re-model-root) * { box-sizing: border-box; }
:is(.re-settings, .re-model-reasoning, .re-model-root) :where(button) {
  display: inline-flex;
  justify-content: center;
  align-items: center;
  gap: var(--sp-4);
  height: var(--sz-32);
  min-width: 0;
  margin: 0;
  padding: 0 var(--sp-8);
  border: 0;
  border-radius: var(--sp-8);
  color: inherit;
  background: transparent;
  font: inherit;
  cursor: pointer;
}
:is(.re-settings, .re-model-reasoning, .re-model-root) :where(button:enabled:hover) { background-color: var(--re-fill); }
:is(.re-settings, .re-model-reasoning, .re-model-root) :is(button, input):focus-visible {
  outline: 2px solid var(--re-ink);
  outline-offset: 1px;
}
:is(.re-settings, .re-model-reasoning, .re-model-root) :is(button:disabled, [aria-disabled=true]) {
  opacity: .5;
  cursor: default;
}
.re-settings, .re-model-reasoning { width: 100%; container-type: inline-size; }
.re-settings { padding-block: var(--sp-12); }
/* DSH defaults to a superellipse, including generated content. Scope true circles to this slot. */
.re-segment, .re-segment .re-segment-item, .re-palette-trigger, .re-palette-picker,
.re-palette-picker button, .re-palette-swatch::after, .re-custom-palette::after,
:is(.re-setting-control, .re-team-row) [role=switch],
:is(.re-setting-control, .re-team-row) [role=switch] > span { corner-shape: round; }
.re-model-reasoning { margin: 0; padding: 0; border: 0; }
.re-model-heading { padding: var(--sp-24) 0 var(--sp-8); font: inherit; font-weight: 600; }
.re-group {
  border-radius: var(--r-seg);
  padding: var(--sp-4);
  background: var(--re-group-bg);
  border: 1px solid var(--re-line);
}
.re-setting-row {
  display: flex;
  position: relative;
  align-items: center;
  justify-content: space-between;
  gap: var(--sp-16);
  padding: var(--sp-8) var(--sp-12);
  min-width: 0;
  min-height: calc(var(--sz-32) + var(--sp-16));
  border-radius: var(--r-inner);
}
.re-setting-row + .re-setting-row::before {
  content: "";
  position: absolute;
  inset: 0 var(--sp-12) auto;
  border-top: 1px solid var(--re-line);
}
.re-setting-copy, .re-setting-title { min-width: 0; overflow-wrap: anywhere; }
.re-setting-title { font-size: 14px; font-weight: 500; line-height: var(--sz-24); }
.re-setting-description { font-size: 12px; line-height: var(--sz-16); color: var(--re-quiet); }
.re-setting-control { display: flex; flex: none; align-items: center; }
.re-setting-control [role=switch], .re-team-row [role=switch] {
  display: flex;
  align-items: center;
  justify-content: flex-start;
  flex: none;
  width: var(--sz-40);
  height: var(--sz-24);
  padding: var(--sp-4);
  border: 0;
  border-radius: var(--r-inner);
  background-color: var(--dsw-alias-fill-secondary, var(--re-fill));
}
.re-setting-control [role=switch][aria-checked=true], .re-team-row [role=switch][aria-checked=true] { background-color: var(--re-ink); }
:is(.re-setting-control, .re-team-row) [role=switch] > span {
  display: block;
  width: var(--sz-16);
  height: var(--sz-16);
  border-radius: calc(var(--r-inner) - var(--sp-4));
  background: var(--re-base);
  transform: translateX(0);
}
:is(.re-setting-control, .re-team-row) [role=switch][aria-checked=true] > span { transform: translateX(var(--sz-16)); }

.re-colours { justify-content: flex-start; gap: var(--sp-8); }
.re-palette { display: flex; align-items: center; height: var(--sz-32); min-width: 0; }
.re-palette .re-palette-trigger {
  height: var(--sz-24);
  gap: var(--sp-8);
  border-radius: var(--r-inner);
  color: var(--re-quiet);
  font-size: 12px;
  white-space: nowrap;
}
.re-palette-trigger[aria-expanded=true], .re-palette-picker[hidden] { display: none; }
.re-bars, .re-depth-track { --re-tint-low: .28; --re-tint-mid: .62; }
.re-bars { display: inline-flex; gap: 2px; }
.re-bars i { background: var(--re-colour); width: 3px; height: var(--sp-12); border-radius: 2px; }
.re-bars i:first-child { opacity: var(--re-tint-low); }
.re-bars i:nth-child(2) { opacity: var(--re-tint-mid); }
.re-segment, .re-palette-picker {
  display: inline-flex;
  align-items: center;
  padding: var(--sp-4);
  border-radius: var(--r-seg);
  height: var(--sz-32);
  background: var(--re-fill);
}
.re-palette-picker, .re-palette-picker [role=radiogroup] { display: flex; gap: var(--sp-4); align-items: center; }
.re-palette-picker svg, .re-chevron { width: var(--sz-16); height: var(--sz-16); flex: none; }
.re-palette-picker button, .re-segment .re-segment-item {
  height: var(--sz-24);
  border-radius: var(--r-inner);
  border: 1px solid transparent;
  color: var(--re-muted);
}
.re-segment { min-width: 0; flex: none; }
.re-segment .re-segment-item { flex: 1 0 auto; padding: 0 var(--sp-8); white-space: nowrap; }
.re-palette-picker button { flex: none; width: var(--sz-24); padding: 0; }
:is(.re-palette-picker,.re-segment) button[aria-checked=true] {
  color: var(--re-ink);
  background-color: var(--re-base);
  border-color: var(--re-hairline);
}
.re-tray-divider { height: var(--sp-12); width: 1px; background: var(--re-line); }
.re-palette-swatch::after, .re-custom-palette[aria-checked=true]::after {
  content: "";
  width: var(--sp-12);
  height: var(--sp-12);
  border-radius: 50%;
  background: var(--re-dot, var(--re-colour));
}
@container (max-width: 400px) {
  .re-colours { padding-inline: var(--sp-8); gap: var(--sp-4); }
  .re-segment .re-segment-item { padding-inline: var(--sp-4); font-size: 12px; }
}
@container (max-width: 380px) {
  .re-colours .re-setting-title { font-size: 13px; }
  .re-palette-picker, .re-palette-picker [role=radiogroup] { gap: 0; }
}
@container (max-width: 320px) {
  .re-colours[data-open=true] .re-setting-title { display: none; }
  .re-colours[data-open=true] { padding-inline: 0; }
  .re-model-reasoning .re-setting-row { gap: var(--sp-4); padding-inline: var(--sp-4); }
}

.re-model-root { position: relative; display: inline-flex; }
.re-model-trigger { max-width: min(224px, 40vw); font-size: 12px; }
.re-model-trigger[aria-expanded=true] { background: var(--re-fill); }
.re-model-trigger .re-chevron { color: var(--re-muted); transform: rotate(90deg); }
.re-model-trigger[aria-expanded=true] .re-chevron { transform: rotate(-90deg); }
.re-model-name, .re-model-row-name, .re-model-option-name, .re-model-provider, .re-model-row-effort, .re-model-effort {
  display: block;
  min-width: 0;
  overflow: clip;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.re-model-effort, .re-model-row-effort { flex-shrink: 0; max-width: 42%; color: var(--re-accent); }
.re-model-menu-shell {
  position: absolute;
  right: 0;
  bottom: calc(100% + var(--sp-8));
  z-index: 1200;
  width: min(216px, var(--re-menu-width, calc(100vw - var(--sp-24))));
  translate: var(--re-menu-x, 0px) var(--re-menu-y, 0px);
}
.re-model-menu {
  position: relative;
  width: 100%;
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: var(--r-seg);
  padding: var(--sp-4);
  background: var(--dsw-alias-bg-layer-2, var(--re-base));
  color: var(--re-ink);
}
.re-model-pane, .re-model-content, .re-model-body { min-width: 0; }
.re-model-back, .re-cap-open, .re-model-row { line-height: var(--sz-24); }
.re-model-row, .re-model-option, .re-subhead, .re-guide-nav, .re-team-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--sp-8);
  width: 100%;
}
.re-model-row {
  padding: var(--sp-4) var(--sp-8);
  gap: var(--sp-4);
  border-radius: var(--r-inner);
  position: relative;
}
.re-model-row::before {
  content: "";
  position: absolute;
  inset: 0 var(--sp-8) auto;
  border-top: 1px solid var(--re-line);
}
.re-model-row-name { flex: 1; text-align: start; }
.re-model-row-effort, .re-model-provider, .re-model-status, .re-model-error, .re-model-reasoning [role=alert] {
  font-size: 12px;
  line-height: var(--sz-16);
}
.re-model-status, .re-model-error, .re-model-reasoning [role=alert] {
  color: var(--re-muted);
  margin: 0;
  padding: var(--sp-8);
  white-space: normal;
  overflow-wrap: anywhere;
}
.re-model-error, .re-model-reasoning [role=alert], .re-adapt-warning {
  color: var(--dsw-alias-state-danger-primary, var(--dsw-alias-label-primary));
}
.re-model-back { padding: 0; color: var(--re-muted); gap: 0; }
.re-subhead { padding-inline-end: var(--sp-8); font-weight: 500; }
.re-model-option { padding: var(--sp-4) var(--sp-8); border-radius: var(--r-inner); text-align: start; }
.re-model-list .re-model-option { height: auto; min-height: var(--sz-40); }
.re-model-option-copy { display: block; min-width: 0; }
.re-model-provider { color: var(--re-muted); }
.re-model-check { flex: none; width: var(--sz-16); text-align: center; }
.re-model-option[aria-checked=true] { background: var(--re-fill); font-weight: 500; }
.re-search {
  width: 100%;
  height: var(--sz-32);
  border: 1px solid var(--re-line);
  border-radius: var(--sp-8);
  margin-bottom: var(--sp-4);
  padding: 0 var(--sp-8);
  text-align: center;
  color: inherit;
  background: var(--re-base);
  font: inherit;
}
.re-pager { display: flex; align-items: center; justify-content: center; gap: var(--sp-4); font-size: 12px; color: var(--re-muted); font-variant-numeric: tabular-nums; }
.re-pager button { width: var(--sz-24); height: var(--sz-24); padding: 0; }
.re-pager span { min-width: var(--sz-40); text-align: center; }
.re-team-row {
  padding: var(--sp-8);
  line-height: var(--sz-24);
  white-space: normal;
}
.re-team-short { display: none; }
.re-model-menu .re-budget-trigger {
  display: flex;
  float: right;
  height: var(--sz-24);
  position: relative;
  z-index: 1;
  padding: 0 var(--sp-4);
  margin: var(--sp-4) var(--sp-4) 0 0;
  font-size: 12px;
  font-variant-numeric: tabular-nums;
}
.re-budget-current { white-space: nowrap; color: var(--re-muted); }
.re-budget-trigger ~ .re-model-content .re-depth-header { flex-wrap: wrap; min-height: var(--sz-24); }
.re-budget-trigger ~ .re-model-content .re-depth-header .re-depth-label { display: none; }
.re-budget-trigger ~ .re-model-content .re-model-body > .re-model-status:first-child { display: flow-root; }

.re-model-menu[data-guidance-card]:not(:has(.re-budget-pane, .re-model-error)) {
  height: 128px;
  display: flex;
  flex-direction: column;
}
.re-model-menu[data-guidance-card] > .re-budget-trigger { position: absolute; top: 0; right: var(--sp-4); }
.re-adapt-heading { padding-inline: var(--sp-8); line-height: var(--sz-24); font-weight: 600; }
.re-model-menu[data-guidance-card] .re-model-content { flex: 1; display: flex; flex-direction: column; justify-content: space-between; }
.re-model-menu[data-guidance-card] .re-model-body {
  display: flex;
  align-items: center;
  gap: var(--sp-8);
  min-height: var(--sz-24);
  padding-inline: var(--sp-8);
}
.re-model-menu[data-guidance-card] .re-model-body:has(.re-model-error) { flex-wrap: wrap; }
.re-model-menu[data-guidance-card] .re-team-row { padding: 0; font-size: 12px; line-height: var(--sz-16); }
.re-model-menu[data-guidance-card] .re-depth ~ .re-team-row { width: auto; flex: none; gap: var(--sp-4); }
.re-model-menu[data-guidance-card] .re-depth ~ .re-team-row .re-team-full { display: none; }
.re-model-menu[data-guidance-card] .re-depth ~ .re-team-row .re-team-short { display: inline; }
.re-model-menu[data-guidance-expanded]:not(:has(.re-budget-pane, .re-model-error)) { height: 280px; }
.re-adapt-open-row, .re-adapt-actions {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--sp-8);
  padding-inline: var(--sp-4);
}
.re-model-menu :is(.re-adapt-actions,.re-adapt-open-row) > button {
  width: 100%;
  min-width: 0;
  height: var(--sz-32);
  padding: 0 var(--sp-4);
  border-radius: var(--sp-8);
  font-size: 12px;
  white-space: nowrap;
}
.re-model-menu [data-re-variant=primary] { background: var(--re-ink); color: var(--re-base); }
.re-model-menu [data-re-variant=outline] { border: 1px solid var(--dsw-alias-border-l2); }
.re-guide { padding-inline: var(--sp-8); }
.re-guide-page { margin-top: var(--sp-4); overflow: clip; }
.re-guide-text {
  height: 192px;
  column-count: 1;
  column-gap: 0;
  column-fill: auto;
  white-space: normal;
  overflow-wrap: anywhere;
  font-size: 12px;
  line-height: var(--sz-16);
  color: var(--re-muted);
}
.re-adapt > * { margin: 0 0 var(--sp-8); }
.re-adapt-switches { padding-inline-start: var(--sp-16); list-style: disc; }
.re-adapt-steps span { display: block; }
.re-adapt-yaml, .re-adapt-steps code { font-size: inherit; line-height: inherit; white-space: pre-wrap; overflow-wrap: anywhere; color: var(--re-ink); }
.re-adapt-panel-line, .re-adapt-label { color: var(--re-ink); font-weight: 600; }
.re-adapt-arrow { margin-inline-end: var(--sp-4); }
@media (prefers-reduced-motion: no-preference) {
  :is(.re-setting-control, .re-team-row) [role=switch] > span { transition: transform 150ms ease; }
  .re-palette-picker:not([hidden]) { animation: re-reveal 140ms ease-out; transform-origin: left center; }
  @keyframes re-reveal { from { opacity: 0; transform: scaleX(.92); } }
}
`;

// src/client/palettes.ts
var DEFAULT_PALETTE_ID = "upstream";
var PALETTES = [
  { id: "upstream", labelKey: "palette.upstream", accent: "#4d70ff" },
  { id: "violet", labelKey: "palette.violet", accent: "#7a2ec4" },
  { id: "ice", labelKey: "palette.ice", accent: "#1f8fc7" },
  { id: "cyan", labelKey: "palette.cyan", accent: "#1aa392" },
  { id: "green", labelKey: "palette.green", accent: "#1fa055" },
  { id: "amber", labelKey: "palette.amber", accent: "#cc8420" },
  { id: "rose", labelKey: "palette.rose", accent: "#cc1f78" }
];
var BY_ID = new Map(PALETTES.map((palette) => [palette.id, palette]));
function paletteOrDefault(id) {
  return BY_ID.get(id) ?? BY_ID.get(DEFAULT_PALETTE_ID);
}
function paletteCss() {
  return PALETTES.filter((palette) => palette.id !== DEFAULT_PALETTE_ID).map((palette) => '.re-model-root[data-palette="' + palette.id + '"] { --re-accent: ' + palette.accent + "; }").join("\n");
}

// src/client/slider-styles.ts
var SLIDER_CSS = paletteCss() + `
.re-depth-slider, .re-depth-track, .re-depth-thumb { corner-shape: round; }
.re-depth { min-width: 0; padding: var(--sp-4) var(--sp-8); }
.re-depth-header, .re-depth-speed { display: flex; align-items: center; gap: var(--sp-4); }
.re-depth-header { line-height: var(--sz-24); }
.re-depth-label { color: var(--re-muted); }
.re-depth-value, .re-depth-mapping { color: var(--re-accent); }
.re-depth-value { font-weight: 600; }
.re-depth-speed { justify-content: space-between; margin-block: var(--sp-4) var(--sp-8); font-size: 12px; line-height: var(--sz-16); color: var(--re-quiet); }
.re-depth-slider {
  --re-fill-w: calc(var(--sz-24) + (100% - var(--sz-24)) * var(--re-ratio));
  --re-cursor: calc(var(--re-fill-w) - var(--r-inner));
  position: relative;
  height: var(--sz-24);
  border-radius: var(--r-inner);
  background: var(--re-fill);
  outline: 1px solid var(--re-line);
  outline-offset: -1px;
  isolation: isolate;
}
.re-depth-track {
  position: absolute;
  z-index: 1;
  inset: 0 auto 0 0;
  width: var(--re-fill-w);
  height: 100%;
  border-radius: var(--r-inner);
  pointer-events: none;
}
.re-depth-track rect { rx: var(--r-inner); }
.re-depth-track stop { stop-color: var(--re-accent); }
.re-depth-slider[data-empty] .re-depth-track { opacity: 0; }
.re-depth-slider[data-empty] .re-depth-thumb { border-color: var(--dsw-alias-border-l2); }
.re-depth-thumb {
  position: absolute;
  z-index: 2;
  top: var(--sp-4);
  left: var(--re-cursor);
  width: var(--sz-16);
  height: var(--sz-16);
  transform: translateX(-50%);
  border: 1px solid transparent;
  border-radius: 50%;
  background: #fff;
  pointer-events: none;
}
.re-depth-input {
  position: absolute;
  z-index: 3;
  inset: calc(-1 * var(--sp-4)) 0;
  width: 100%;
  height: var(--sz-32);
  padding: 0;
  margin: 0;
  opacity: 0;
  cursor: grab;
  touch-action: pan-y;
}
.re-depth-input:active { cursor: grabbing; }
.re-depth-input:disabled { cursor: wait; }
.re-depth-slider:has(.re-depth-input:focus-visible) { outline: 2px solid var(--re-ink); outline-offset: 4px; }
.re-effort-sr { position: absolute; width: 1px; height: 1px; clip-path: inset(50%); overflow: clip; }
.re-model-menu[data-guidance-card] .re-depth { padding: 0; flex: 1; }
.re-model-menu[data-guidance-card] :is(.re-depth-header, .re-depth-speed) { display: none; }
.re-model-menu[data-guidance-card] .re-depth-input { inset-block: 0; height: var(--sz-24); }

/* Original 17 \xD7 20 thumb and particle strip inside the same 24px layout. */
.re-depth-slider[data-particles] {
  --re-block-w: 17px;
  --re-fill-w: calc(var(--re-block-w) + (100% - var(--re-block-w)) * var(--re-ratio));
  --re-cursor: calc(var(--re-fill-w) - var(--re-block-w) / 2);
  border-block: 2px solid transparent;
  border-radius: 7px / 9px;
  background-clip: padding-box;
  outline-color: transparent;
}
.re-depth-slider[data-particles] .re-depth-track { border-radius: 7px; }
.re-depth-slider[data-particles] .re-depth-track rect { rx: 7px; }
.re-depth-slider[data-particles] .re-depth-thumb {
  top: 0;
  width: var(--re-block-w);
  height: 100%;
  border-color: var(--dsw-alias-border-l2);
  border-radius: 6px;
}
.re-depth-slider[data-particles] .re-depth-input { inset-block: -6px; }
.re-model-menu[data-guidance-card] .re-depth-slider[data-particles] .re-depth-input { inset-block: -2px; }
.re-depth-canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  z-index: 1;
  border-radius: 7px;
  pointer-events: none;
}
@media (prefers-reduced-motion: no-preference) {
  .re-depth:not(.is-dragging) .re-depth-slider { --re-slide: 160ms ease; }
  .re-depth:not(.is-dragging) .re-depth-thumb { transition: left var(--re-slide); }
  .re-depth:not(.is-dragging) .re-depth-track { transition: width var(--re-slide), opacity 140ms ease; }
}
`;

// src/client/pixel-theme.js
var DEFAULT_COLOR = "#9864db";
var parseHex = (hex) => [1, 3, 5].map((offset) => parseInt(hex.slice(offset, offset + 2), 16));
function rgbToHsl(rgb) {
  const [r, g, b] = rgb.map((value) => value / 255);
  const high = Math.max(r, g, b), low = Math.min(r, g, b);
  const delta = high - low, lightness = (high + low) / 2;
  if (!delta) return [0, 0, lightness];
  const saturation = delta / (1 - Math.abs(2 * lightness - 1));
  const hue = high === r ? ((g - b) / delta + 6) % 6 : high === g ? (b - r) / delta + 2 : (r - g) / delta + 4;
  return [hue * 60, saturation, lightness];
}
function hslToRgb([h, s, l]) {
  const hue = (h % 360 + 360) % 360 / 60;
  const chroma = (1 - Math.abs(2 * l - 1)) * s;
  const x = chroma * (1 - Math.abs(hue % 2 - 1));
  const m = l - chroma / 2;
  const components = hue < 1 ? [chroma, x, 0] : hue < 2 ? [x, chroma, 0] : hue < 3 ? [0, chroma, x] : hue < 4 ? [0, x, chroma] : hue < 5 ? [x, 0, chroma] : [chroma, 0, x];
  return components.map((value) => Math.round((value + m) * 255));
}
function makePixelPalette(hex) {
  const [hue, saturation, lightness] = rgbToHsl(parseHex(hex));
  const chroma = Math.min(0.9, saturation * 1.08);
  const deep = Math.max(0.3, Math.min(0.48, lightness * 0.86));
  const tone = (light, strength = 1) => hslToRgb([hue, chroma * strength, light]);
  return {
    leftColor: tone(0.83, 0.84),
    deepViolet: tone(deep),
    deepMid: tone(deep + 0.055),
    midPurple: tone(deep + 0.11),
    softMid: tone(deep + 0.16),
    softLilac: tone(0.71, 0.9),
    paleCool: tone(0.77, 0.86),
    highlightColor: tone(0.82, 0.8),
    peakColor: tone(0.91, 0.76)
  };
}

// src/client/pixel-field.js
var clamp = (value, min, max) => Math.min(max, Math.max(min, value));
var smoothstep = (edge0, edge1, value) => {
  const x = clamp((value - edge0) / (edge1 - edge0), 0, 1);
  return x * x * (3 - 2 * x);
};
var mix = (from, to2, amount) => from + (to2 - from) * amount;
var mixColor = (from, to2, amount) => `rgb(${Math.round(mix(from[0], to2[0], amount))} ${Math.round(mix(from[1], to2[1], amount))} ${Math.round(mix(from[2], to2[2], amount))})`;
var PixelField = class {
  constructor(canvas, reducedMotion) {
    this._canvas = canvas;
    this._reducedMotion = reducedMotion;
    this._palette = makePixelPalette(DEFAULT_COLOR);
    this._isMax = false;
    this._frame = null;
    this._reveal = 0;
    this._maxStartedAt = 0;
    this._lastFrame = 0;
    this._seed = Math.random() * 1e4;
    this._tick = (time) => {
      this._frame = null;
      if (!this._isMax || document.hidden || this._reducedMotion.matches) return;
      this._lastFrame = time;
      this._reveal = smoothstep(0, 1, (Date.now() - this._maxStartedAt) / 1e3);
      this._drawPixelField(Date.now());
      this._frame = requestAnimationFrame(this._tick);
    };
    this.resize();
  }
  resize() {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    this._canvas.width = Math.round((this._canvas.parentElement?.clientWidth || 0) * ratio);
    this._canvas.height = Math.round((this._canvas.parentElement?.clientHeight || 0) * ratio);
    this._buildPixelGrid();
    this._drawPixelField(Date.now());
  }
  setColor(hex) {
    this._palette = makePixelPalette(hex);
    this._drawPixelField(Date.now());
  }
  setActive(active) {
    if (active === this._isMax) return;
    this._isMax = active;
    this._maxStartedAt = Date.now();
    this._reveal = this._reducedMotion.matches ? 1 : 0;
    this.sync();
  }
  sync() {
    if (this._frame !== null) cancelAnimationFrame(this._frame);
    this._frame = null;
    this._canvas.hidden = !this._isMax;
    this._canvas.dataset.animation = "stopped";
    this._drawPixelField(Date.now());
    if (!this._isMax || document.hidden) return;
    if (this._reducedMotion.matches) {
      this._reveal = 1;
      this._drawPixelField(Date.now());
      this._canvas.dataset.animation = "reduced-motion";
      return;
    }
    this._canvas.dataset.animation = "running";
    this._frame = requestAnimationFrame(this._tick);
  }
  _buildPixelGrid() {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    const width = this._canvas.width / ratio;
    const height = this._canvas.height / ratio;
    if (width <= 0 || height <= 0) {
      this._pixelGrid = [];
      return;
    }
    const rows = 8;
    const cell = height / rows;
    const gap = 0.18;
    const columns = Math.ceil(width / cell);
    const cells = [];
    for (let row = 0; row < rows; row += 1) {
      for (let column = 0; column < columns; column += 1) {
        const x = column * cell;
        const y = row * cell;
        const nX = (x + cell * 0.5) / width;
        cells.push({
          x,
          y,
          row,
          column,
          nX,
          base: Math.abs(Math.sin(column * 12.9898 + row * 78.233 + this._seed) * 43758.5453) % 1,
          tempo: Math.abs(Math.sin(column * 7.13 + row * 19.41 + this._seed) * 19341.731) % 1,
          phase: Math.abs(Math.sin(column * 31.17 + row * 11.93 + this._seed) * 28437.123) % 1,
          chroma: Math.abs(Math.sin(column * 9.47 + row * 67.13 + this._seed) * 15823.917) % 1,
          purple: 0.28 + smoothstep(0, 1, nX) * 0.72,
          intensity: 0.65 + smoothstep(0, 1, nX) * 0.35,
          depth: smoothstep(0.25, 0.88, nX)
        });
      }
    }
    this._pixelGrid = cells;
    this._pixelCell = cell;
    this._pixelGap = gap;
    this._pixelRows = rows;
  }
  _drawPixelField(time) {
    const context = this._canvas.getContext("2d");
    if (!context || !this._canvas.width || !this._canvas.height) return;
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    const width = this._canvas.width / ratio;
    const height = this._canvas.height / ratio;
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    context.clearRect(0, 0, width, height);
    if (!this._isMax) return;
    const reveal = this._reducedMotion.matches ? 1 : this._reveal;
    const frontier = 1 - reveal;
    const cells = this._pixelGrid || [];
    const cell = this._pixelCell || height / 8;
    const gap = this._pixelGap ?? 0.18;
    const elapsed = this._reducedMotion.matches ? 1600 : Math.max(0, time - this._maxStartedAt);
    const leftColor = this._palette.leftColor;
    const deepViolet = this._palette.deepViolet;
    const deepMid = this._palette.deepMid;
    const midPurple = this._palette.midPurple;
    const softMid = this._palette.softMid;
    const softLilac = this._palette.softLilac;
    const paleCool = this._palette.paleCool;
    const highlightColor = this._palette.highlightColor;
    const peakColor = this._palette.peakColor;
    const tones = [
      deepViolet,
      deepViolet,
      deepMid,
      deepMid,
      midPurple,
      midPurple,
      midPurple,
      softMid,
      softMid,
      softLilac,
      paleCool
    ];
    const flowDuration = 4e3;
    const rawFlow = elapsed / flowDuration;
    const flowCycle = Math.floor(rawFlow);
    const easedFlow = flowCycle + smoothstep(0, 1, rawFlow - flowCycle);
    context.save();
    context.beginPath();
    if (typeof context.roundRect === "function") {
      context.roundRect(0, 0, width, height, 7);
    } else {
      context.rect(0, 0, width, height);
    }
    context.clip();
    const backdrop = context.createLinearGradient(0, 0, width, 0);
    backdrop.addColorStop(0, mixColor(leftColor, leftColor, 0));
    backdrop.addColorStop(1, mixColor(deepViolet, deepViolet, 0));
    context.fillStyle = backdrop;
    context.fillRect(0, 0, width, height);
    for (const c of cells) {
      const { x, y, row, nX, base, tempo, phase, chroma, purple, intensity, depth } = c;
      const revealAlpha = smoothstep(frontier - 0.1, frontier + 0.07, nX);
      if (revealAlpha <= 2e-3) continue;
      const period = 650 + tempo * 1150;
      const localTime = elapsed + phase * period;
      const cycle = Math.floor(localTime / period);
      const cycleProgress = localTime % period / period;
      const cycleHash = Math.abs(
        Math.sin(c.column * 17.17 + row * 41.73 + cycle * 13.11 + this._seed) * 24634.6345
      ) % 1;
      const widthHash = Math.abs(
        Math.sin(c.column * 5.37 + row * 29.11 + cycle * 7.43 + this._seed) * 17391.443
      ) % 1;
      const pulseCenter = 0.2 + cycleHash * 0.55;
      const pulseWidth = 0.12 + widthHash * 0.11;
      const pulseDistance = (cycleProgress - pulseCenter) / pulseWidth;
      const pulseEnvelope = Math.exp(-pulseDistance * pulseDistance * 1.45);
      const activeCycle = cycleHash > 0.04 ? 1 : 0.5;
      const irregularFlicker = pulseEnvelope * activeCycle;
      const flowCoordinate = (nX + easedFlow) * 9;
      const flowIndex = Math.floor(flowCoordinate);
      const flowProgress = smoothstep(0, 1, flowCoordinate - flowIndex);
      const flowHashA = Math.abs(
        Math.sin(flowIndex * 18.31 + row * 37.17) * 19283.173
      ) % 1;
      const flowHashB = Math.abs(
        Math.sin((flowIndex + 1) * 18.31 + row * 37.17) * 19283.173
      ) % 1;
      const clusterGate = smoothstep(0.46, 0.84, mix(flowHashA, flowHashB, flowProgress));
      const wavePhase = (nX + easedFlow + row * 0.06 + base * 0.02) * Math.PI * 2;
      const directionalWave = Math.pow(0.5 + 0.5 * Math.cos(wavePhase), 5);
      const directionalFlow = Math.max(clusterGate, directionalWave * 0.62);
      const flowingFlicker = Math.max(
        irregularFlicker * (0.72 + directionalFlow * 0.38),
        directionalFlow * (0.38 + base * 0.28)
      );
      let lightAmount = flowingFlicker;
      const revealGlow = reveal < 0.995 ? Math.exp(-((nX - frontier) ** 2) / 0.012) * (1 - smoothstep(0.7, 1, reveal)) : 0;
      lightAmount = Math.max(lightAmount, revealGlow * (0.4 + base * 0.4));
      const peakHighlight = lightAmount > 0.32 && irregularFlicker > 0.12 && cycleHash > 0.26;
      const hottestHighlight = lightAmount > 0.68 && irregularFlicker > 0.3 && cycleHash > 0.48;
      const highlightAmount = peakHighlight ? 0.74 : clamp(lightAmount * (0.44 + cycleHash * 0.3), 0, 0.64);
      const toneDrift = base * 0.28 + depth * 0.28 + cycleProgress * 0.38 + easedFlow * 0.18 + cycleHash * 0.2 + Math.sin(elapsed * 135e-5 + phase * Math.PI * 2) * 0.14;
      const tonePosition = (toneDrift % 1 + 1) % 1 * tones.length;
      const toneIndex = Math.floor(tonePosition);
      const toneMix = tonePosition - toneIndex;
      const toneA = tones[toneIndex];
      const toneB = tones[(toneIndex + 1) % tones.length];
      const cellTone = [
        mix(toneA[0], toneB[0], toneMix),
        mix(toneA[1], toneB[1], toneMix),
        mix(toneA[2], toneB[2], toneMix)
      ];
      const variedPurple = cellTone.map((channel, index) => mix(deepViolet[index], channel, 0.18 + (1 - depth) * 0.42));
      const colourWeight = clamp(purple + (base - 0.5) * 0.14, 0.14, 1);
      const baseColor = [
        mix(leftColor[0], variedPurple[0], colourWeight),
        mix(leftColor[1], variedPurple[1], colourWeight),
        mix(leftColor[2], variedPurple[2], colourWeight)
      ];
      const localHighlight = leftColor.map((channel, index) => mix(channel, highlightColor[index], nX));
      const color = hottestHighlight ? mixColor(baseColor, peakColor, 0.8) : mixColor(baseColor, localHighlight, highlightAmount);
      const baseOpacity = 0.86 + base * 0.12;
      context.globalAlpha = peakHighlight || hottestHighlight ? revealAlpha * intensity : revealAlpha * intensity * clamp(baseOpacity + flowingFlicker * 0.12, 0, 1);
      context.fillStyle = color;
      context.fillRect(x + gap * 0.5, y + gap * 0.5, cell - gap, cell - gap);
    }
    context.restore();
    context.globalAlpha = 1;
  }
};

// src/client/controls.tsx
var import_react2 = require("react");
var import_jsx_runtime2 = require("react/jsx-runtime");
function Chevron({ back = false }) {
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("svg", { className: "re-chevron", viewBox: "0 0 16 16", fill: "none", stroke: "currentColor", strokeWidth: "1.5", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("path", { d: back ? "M10 3.5L5.5 8 10 12.5" : "M6 3.5L10.5 8 6 12.5" }) });
}
function Back({ t, onClick, label, title, className = "" }) {
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("button", { type: "button", className: "re-model-back " + className, "aria-label": label, title, onClick, children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Chevron, { back: true }),
    t("nav.back")
  ] });
}
function Pager({ page, total, go: go2, t }) {
  if (total < 2) return null;
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "re-pager", children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
      "button",
      {
        type: "button",
        "aria-label": t("nav.prev"),
        "aria-disabled": page === 0,
        onClick: () => page > 0 && go2(page - 1),
        children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Chevron, { back: true })
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { "aria-live": "polite", children: [
      page + 1,
      " / ",
      total
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
      "button",
      {
        type: "button",
        "aria-label": t("nav.next"),
        "aria-disabled": page === total - 1,
        onClick: () => page < total - 1 && go2(page + 1),
        children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Chevron, {})
      }
    )
  ] });
}
function Choices({ items, t, label, className, busy, search, empty, segmented = false }) {
  const [filter, setFilter] = (0, import_react2.useState)("");
  const [start, setStart] = (0, import_react2.useState)(() => Math.max(0, items.findIndex((item) => item.selected)));
  const group = (0, import_react2.useRef)(null);
  const pendingFocus = (0, import_react2.useRef)(null);
  const searchable = search && items.length > 12;
  const term = searchable ? filter.trim().toLowerCase() : "";
  const options = term ? items.filter((item) => [item.label, item.detail, item.id].some((value) => value?.toLowerCase().includes(term))) : items;
  const size = 5;
  const total = Math.ceil(options.length / size);
  const page = Math.max(0, Math.min(Math.floor(start / size), total - 1));
  const offset = page * size;
  const visible = options.slice(offset, offset + size);
  const active = visible.find((item) => item.selected && !item.disabled) ?? visible.find((item) => !item.disabled);
  (0, import_react2.useLayoutEffect)(() => {
    if (pendingFocus.current === null) return;
    group.current?.querySelectorAll("[role=radio]")[pendingFocus.current]?.focus();
    pendingFocus.current = null;
  });
  const navigate = (event, index) => {
    if (!["ArrowUp", "ArrowDown", "ArrowRight", "ArrowLeft", "Home", "End"].includes(event.key)) return;
    if (!segmented && event.key === "ArrowLeft") return;
    event.preventDefault();
    event.stopPropagation();
    if (busy || !options.some((item) => !item.disabled)) return;
    const step = ["ArrowUp", "ArrowLeft", "End"].includes(event.key) ? -1 : 1;
    let next = event.key === "Home" ? -1 : event.key === "End" ? 0 : index;
    do {
      next = (next + step + options.length) % options.length;
    } while (options[next].disabled);
    if (Math.floor(next / size) === page) {
      group.current?.querySelectorAll("[role=radio]")[next % size]?.focus();
    } else pendingFocus.current = next % size;
    setStart(next);
    if (segmented && !options[next].selected) options[next].onChoose();
  };
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [
    searchable && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
      "input",
      {
        className: "re-search",
        "aria-label": search,
        placeholder: search,
        value: filter,
        onChange: (e) => {
          setFilter(e.target.value);
          setStart(0);
        }
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { ref: group, className: segmented ? "re-segment" : className, role: "radiogroup", "aria-label": label, children: visible.map((item, i) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
      "button",
      {
        type: "button",
        className: segmented ? "re-segment-item" : "re-model-option",
        role: "radio",
        title: item.title ?? item.label,
        "aria-checked": item.selected,
        tabIndex: item === active ? 0 : -1,
        disabled: busy || item.disabled,
        onKeyDown: (event) => navigate(event, offset + i),
        onClick: () => {
          if (!segmented || !item.selected) item.onChoose();
        },
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "re-model-option-copy", children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "re-model-option-name", children: item.label }),
            item.detail && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "re-model-provider", children: item.detail })
          ] }),
          !segmented && item.selected && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "re-model-check", "aria-hidden": "true", children: "\u2713" })
        ]
      },
      item.id
    )) }),
    !visible.length && empty && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { role: "status", className: "re-model-status", children: empty }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Pager, { page, total, go: (n) => setStart(n * size), t })
  ] });
}
function GuidePages({ t, children, back }) {
  const text = (0, import_react2.useRef)(null);
  const [page, setPage] = (0, import_react2.useState)(0);
  const [total, setTotal] = (0, import_react2.useState)(1);
  (0, import_react2.useLayoutEffect)(() => {
    const node = text.current;
    if (!node) return;
    const measure = () => {
      const count = Math.max(1, Math.round(node.scrollWidth / Math.max(1, node.clientWidth)));
      setTotal(count);
      setPage((p) => Math.min(p, count - 1));
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(node);
    return () => observer.disconnect();
  }, [children]);
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "re-guide", onKeyDown: (event) => {
    const step = ["ArrowRight", "PageDown"].includes(event.key) ? 1 : ["ArrowLeft", "PageUp"].includes(event.key) ? -1 : 0;
    if (step) {
      event.preventDefault();
      event.stopPropagation();
      setPage((p) => Math.max(0, Math.min(total - 1, p + step)));
    }
  }, children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "re-guide-nav", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Back, { t, onClick: back, className: "re-adapt-cancel", label: t("guidance.collapse") }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Pager, { t, page, total, go: setPage })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "re-guide-page", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "re-guide-text", ref: text, style: { transform: "translateX(" + -100 * page + "%)" }, children }) })
  ] });
}

// src/client/model-settings.tsx
var import_react3 = require("react");

// src/client/model-capabilities.ts
var capabilityLevels = ["off", "minimal", "low", "medium", "high", "xhigh", "max"];
function settingsObject(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value) ? value : void 0;
}
function capabilityMap(value) {
  return Object.fromEntries(Object.entries(settingsObject(value) ?? {}).filter(
    (entry) => typeof entry[1] === "string" || entry[1] === null
  ));
}
function validCapability(value) {
  if (value === void 0 || value === false) return true;
  const object = settingsObject(value);
  if (object === void 0) return false;
  const entries = Object.entries(object);
  return entries.some(([level]) => level !== "off") && entries.every(([level, wire]) => capabilityLevels.some((item) => item === level) && (typeof wire === "string" ? wire.trim().length > 0 : level === "off" && wire === null));
}
function withCapability(model, value) {
  const next = { ...model };
  if (value === void 0) delete next.reasoningEfforts;
  else next.reasoningEfforts = value;
  return next;
}

// src/client/model-settings.tsx
var import_jsx_runtime3 = require("react/jsx-runtime");
function registerModelSettings(ctx) {
  ctx.slots.inject("settings.models.model-fields", () => ctx.slots.register({
    name: "settings.models.model-fields",
    key: "llm-pi-ai",
    locale: NS
  }, ModelReasoningSettings));
}
function ModelReasoningSettings({ model, inherited, position, disabled, onChange, t }) {
  const value = model.reasoningEfforts;
  const mode = value === void 0 ? "inherit" : value === false ? "disabled" : "custom";
  const map = capabilityMap(value);
  const [confirmed, setConfirmed] = (0, import_react3.useState)(() => capabilityMap(value));
  const lastCustom = (0, import_react3.useRef)(void 0);
  const supported = { ...capabilityMap(inherited.reasoningEfforts), ...confirmed, ...map };
  const canCustomize = validCapability(supported);
  const maximum = capabilityLevels.filter((level) => level !== "off" && Object.hasOwn(map, level)).at(-1) ?? "";
  const change = (next) => onChange(withCapability(model, next));
  const changeSupported = (next, cap = maximum) => {
    setConfirmed(next);
    const index = cap === "" ? capabilityLevels.length : capabilityLevels.indexOf(cap);
    change(Object.fromEntries(Object.entries(next).filter(([level]) => capabilityLevels.indexOf(level) <= index)));
  };
  const [open, setOpen] = (0, import_react3.useState)(false);
  const root = (0, import_react3.useRef)(null);
  const wasOpen = (0, import_react3.useRef)(false);
  const editing = open && mode === "custom" && !disabled;
  (0, import_react3.useLayoutEffect)(() => {
    if (editing) root.current?.querySelector('[role=radio][tabindex="0"]')?.focus();
    else if (wasOpen.current) root.current?.querySelector(".re-cap-open")?.focus();
    wasOpen.current = editing;
  }, [editing]);
  const modes = ["inherit", "disabled", "custom"].map((next) => ({
    id: next,
    selected: mode === next,
    disabled: next === "custom" && !canCustomize,
    label: t(next === "inherit" ? "models.inherit" : next === "disabled" ? "models.disabled" : "models.custom"),
    onChoose: () => {
      if (mode === "custom") lastCustom.current = map;
      if (next === "custom") {
        const restored = capabilityMap(lastCustom.current ?? inherited.reasoningEfforts);
        if (!validCapability(restored)) return;
        setConfirmed(restored);
        change(restored);
      } else change(next === "inherit" ? void 0 : false);
    }
  }));
  const caps = capabilityLevels.filter((level) => level !== "off" && Object.hasOwn(supported, level)).map((level) => ({
    id: level,
    label: level,
    selected: maximum === level,
    onChoose: () => {
      changeSupported(supported, level);
      setOpen(false);
    }
  }));
  const capLabel = t("models.maximum") + " " + position;
  const modeLabel = t("models.mode") + " " + position;
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
    "fieldset",
    {
      ref: root,
      className: "re-model-reasoning",
      disabled,
      "aria-label": modeLabel,
      onKeyDown: (event) => {
        if (editing && event.key === "Escape") {
          event.preventDefault();
          event.stopPropagation();
          setOpen(false);
        }
      },
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("legend", { className: "re-model-heading", children: t("models.title") }),
        editing ? /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(import_jsx_runtime3.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Back, { t, onClick: () => setOpen(false) }),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "re-group", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Choices, { items: caps, t, label: capLabel, className: "re-cap-list" }) })
        ] }) : /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "re-group", children: [
          /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "re-setting-row", children: [
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "re-setting-title", children: t("models.mode") }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Choices, { t, items: modes, label: modeLabel, segmented: true })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "re-setting-row", children: [
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "re-setting-title", children: t("models.maximum") }),
            mode === "custom" && maximum && caps.length > 1 && caps.length <= 4 ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Choices, { t, items: caps, label: capLabel, segmented: true }) : /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
              "button",
              {
                type: "button",
                className: "re-cap-open",
                "aria-label": capLabel,
                disabled: mode !== "custom" || !caps.length || caps.length === 1 && !!maximum,
                onClick: () => setOpen(true),
                children: [
                  mode === "disabled" ? "\u2014" : maximum || t("models.automatic"),
                  mode === "custom" && caps.length > 1 && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Chevron, {})
                ]
              }
            )
          ] })
        ] }),
        !validCapability(value) ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("p", { role: "alert", children: t("models.invalid") }) : null
      ]
    }
  );
}

// src/client/levels.ts
var RUNGS = ["off", "minimal", "low", "medium", "high", "xhigh", "max"];
function effortStops(offered) {
  const ids = [...new Set(offered)];
  if (ids.length < 2) return [];
  if (ids.some((id) => !RUNGS.includes(id))) return ids.map((id) => ({ rung: id, send: id }));
  const supported = RUNGS.map((id, index) => ids.includes(id) ? index : -1).filter((index) => index >= 0);
  return RUNGS.map((rung, index) => {
    const closest = supported.reduce((best, next) => Math.abs(next - index) <= Math.abs(best - index) ? next : best);
    return { rung, send: RUNGS[closest] };
  });
}
var LEVEL_NAME_KEYS = /* @__PURE__ */ new Map([
  ["off", "level.off"],
  ["minimal", "level.minimal"],
  ["low", "level.low"],
  ["medium", "level.medium"],
  ["high", "level.high"],
  ["xhigh", "level.xhigh"],
  ["max", "level.ultra"]
]);
function displayLevelName(id, t) {
  const key = LEVEL_NAME_KEYS.get(id);
  return key === void 0 ? id : t(key);
}
function levelsText(ids, t) {
  return ids.length ? ids.map((id) => displayLevelName(id, t)).join(" / ") : t("level.none");
}

// src/client/menu-position.ts
var SETTLE_FRAMES = 20;
var MAX_CHASE_FRAMES = 600;
var CLIPPING_OVERFLOW = /* @__PURE__ */ new Set(["hidden", "auto", "scroll", "clip"]);
function clientBox(el) {
  const rect = el.getBoundingClientRect();
  const left = rect.left + el.clientLeft;
  const top = rect.top + el.clientTop;
  return { left, top, right: left + el.clientWidth, bottom: top + el.clientHeight };
}
function collectClipAncestors(menu) {
  const ancestors = [];
  for (let el = menu.parentElement; el !== null; el = el.parentElement) {
    const style = getComputedStyle(el);
    if (style.display === "contents") continue;
    const x = CLIPPING_OVERFLOW.has(style.overflowX);
    const y = CLIPPING_OVERFLOW.has(style.overflowY);
    if (x || y) ancestors.push({ el, x, y });
  }
  return ancestors;
}
function positionModelMenu(root, menu) {
  const viewport = window.visualViewport;
  let frame = 0;
  let chaseFrames = 0;
  let stableFrames = 0;
  let appliedKey = "";
  let clips = [];
  const viewportBox = () => {
    const left = viewport?.offsetLeft ?? 0;
    const top = viewport?.offsetTop ?? 0;
    const width = viewport?.width ?? document.documentElement.clientWidth;
    const height = viewport?.height ?? window.innerHeight;
    return { left, top, right: left + width, bottom: top + height };
  };
  const visibleBox = () => {
    const box = viewportBox();
    for (const { el, x, y } of clips) {
      const client = clientBox(el);
      if (x && client.right > client.left) {
        box.left = Math.max(box.left, client.left);
        box.right = Math.min(box.right, client.right);
      }
      if (y && client.bottom > client.top) {
        box.top = Math.max(box.top, client.top);
        box.bottom = Math.min(box.bottom, client.bottom);
      }
    }
    return box;
  };
  const geometry = () => {
    const anchor = root.getBoundingClientRect();
    const box = visibleBox();
    const key = `${Math.round(anchor.left)},${Math.round(anchor.top)},${Math.round(anchor.right)},${Math.round(anchor.bottom)},${Math.round(box.left)},${Math.round(box.top)},${Math.round(box.right)},${Math.round(box.bottom)}`;
    return { anchor, box, key };
  };
  const apply2 = ({ anchor, box, key }) => {
    const margin = 12;
    const left = box.left + margin;
    const top = box.top + margin;
    const usableWidth = Math.max(0, box.right - box.left - margin * 2);
    const usableHeight = Math.max(0, box.bottom - box.top - margin * 2);
    const bottom = anchor.top - 8;
    const above = bottom - top;
    menu.style.setProperty("--re-menu-width", `${usableWidth}px`);
    const below = Math.max(0, top + usableHeight - anchor.bottom - 8);
    const placeBelow = menu.offsetHeight > above && below > above;
    const baseLeft = anchor.right - menu.offsetWidth;
    const baseTop = bottom - menu.offsetHeight;
    const x = Math.max(left, Math.min(baseLeft, left + usableWidth - menu.offsetWidth));
    const desiredTop = placeBelow ? anchor.bottom + 8 : baseTop;
    const y = Math.max(top, Math.min(desiredTop, top + usableHeight - menu.offsetHeight));
    menu.style.setProperty("--re-menu-x", `${x - baseLeft}px`);
    menu.style.setProperty("--re-menu-y", `${y - baseTop}px`);
    appliedKey = key;
  };
  const update = () => {
    apply2(geometry());
  };
  const chase = () => {
    frame = 0;
    const current = geometry();
    if (current.key !== appliedKey) {
      apply2(current);
      stableFrames = 0;
    } else {
      stableFrames += 1;
    }
    chaseFrames += 1;
    if (stableFrames >= SETTLE_FRAMES || chaseFrames >= MAX_CHASE_FRAMES) return;
    frame = requestAnimationFrame(chase);
  };
  const startChase = () => {
    stableFrames = 0;
    if (frame !== 0) return;
    chaseFrames = 0;
    frame = requestAnimationFrame(chase);
  };
  const observed = /* @__PURE__ */ new Set();
  const observeOnce = (el) => {
    if (observed.has(el)) return;
    observed.add(el);
    observer.observe(el);
  };
  function onLayoutChange() {
    clips = collectClipAncestors(menu);
    observeOnce(root);
    observeOnce(menu);
    for (const { el } of clips) observeOnce(el);
    update();
    startChase();
  }
  const observer = new ResizeObserver(onLayoutChange);
  onLayoutChange();
  window.addEventListener("resize", onLayoutChange);
  window.addEventListener("scroll", update, true);
  viewport?.addEventListener("resize", onLayoutChange);
  viewport?.addEventListener("scroll", update);
  return () => {
    if (frame !== 0) cancelAnimationFrame(frame);
    frame = 0;
    observer.disconnect();
    observed.clear();
    window.removeEventListener("resize", onLayoutChange);
    window.removeEventListener("scroll", update, true);
    viewport?.removeEventListener("resize", onLayoutChange);
    viewport?.removeEventListener("scroll", update);
  };
}

// src/client/selection.ts
function requireAcceptedSelection(result) {
  if (result !== void 0 && !result.ok) throw new Error(result.error?.message ?? "Model selection was rejected");
}
function unsupportedEffort(current, offered) {
  return current !== void 0 && !offered?.some((level) => level.id === current) ? current : void 0;
}

// src/client/context-budget.tsx
var import_react4 = require("react");
var import_jsx_runtime4 = require("react/jsx-runtime");
var legacyPresets = [262144, 512e3];
var validCount = (n) => n === null || Number.isSafeInteger(n) && n >= 0;
async function configure(rpc, route, tokens) {
  const query = tokens === void 0 ? route : { ...route, tokens };
  const result = await rpc.call("/api", "contextBudget/configure", { args: { query } });
  const view = result?.value;
  const presets = view?.presets ?? legacyPresets;
  if (!result?.ok || !view || typeof view.available !== "boolean" || !Array.isArray(presets) || presets.length > 10 || view.supportsMax !== void 0 && typeof view.supportsMax !== "boolean" || !presets.every((n, i) => Number.isSafeInteger(n) && n > (presets[i - 1] ?? 0)) || (view.selected === "max" ? !view.supportsMax : !validCount(view.selected) || view.selected === 0) || !validCount(view.effective) || !validCount(view.maximum ?? null) || !validCount(view.automatic ?? null)) {
    throw new Error("Invalid session context budget response");
  }
  return view;
}
var pending = /* @__PURE__ */ new Map();
function request(rpc, route, tokens) {
  const previous = pending.get(route.sessionId);
  const run = () => configure(rpc, route, tokens);
  const task = previous ? previous.then(run, run) : run();
  if (tokens !== void 0) {
    pending.set(route.sessionId, task);
    const done = () => {
      if (pending.get(route.sessionId) === task) pending.delete(route.sessionId);
    };
    void task.then(done, done);
  }
  return task;
}
var compact = (tokens) => tokens < 1e3 ? String(tokens) : `${(tokens / 1e3).toLocaleString(void 0, { maximumFractionDigits: 1 })}K`;
function ContextBudgetMenu({ rpc, route, locked, t, children, hideTrigger }) {
  const { sessionId, provider, model } = route ?? {};
  const [view, setView] = (0, import_react4.useState)(null);
  const [open, setOpen] = (0, import_react4.useState)(false);
  const [saving, setSaving] = (0, import_react4.useState)(false);
  const [failed, setFailed] = (0, import_react4.useState)(false);
  const trigger = (0, import_react4.useRef)(null);
  const list = (0, import_react4.useRef)(null);
  const wasOpen = (0, import_react4.useRef)(false);
  (0, import_react4.useEffect)(() => {
    if (!rpc || !sessionId || !provider || !model) return;
    let current = true;
    void request(rpc, { sessionId, provider, model }).then((value) => {
      if (current) setView(value);
    }).catch(() => {
      if (current) setView(null);
    });
    return () => {
      current = false;
    };
  }, [rpc, sessionId, provider, model]);
  (0, import_react4.useLayoutEffect)(() => {
    if (open) {
      const selected = list.current?.querySelector('[aria-checked="true"]:enabled');
      const target = selected ?? list.current?.querySelector("[role=radio]:enabled");
      target?.focus();
    } else if (wasOpen.current) {
      trigger.current?.focus();
    }
    wasOpen.current = open;
  }, [open]);
  const label = (tokens) => tokens === null ? t("budget.auto") : tokens === "max" ? t("budget.max") : `${Math.round(tokens / 1e3)}K`;
  const describe = (tokens, actual) => {
    const value = label(tokens);
    if (actual === null) return `${value} \xB7 ${t("budget.unknown")}`;
    return actual !== void 0 && actual !== tokens ? `${value} \u2192 ${compact(actual)}` : value;
  };
  if (!open || !view?.available) {
    const mode = view && typeof view.selected !== "number" ? label(view.selected) : "";
    const amount = view?.effective == null ? "\u2014" : view.selected === view.effective ? label(view.selected) : compact(view.effective);
    const title = view?.available ? `${t("budget.label")} \xB7 ${describe(view.selected, view.effective)}` : "";
    return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [
      !hideTrigger && view?.available && /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(
        "button",
        {
          type: "button",
          className: "re-budget-trigger",
          ref: trigger,
          "data-extended": mode || amount.length > 5 ? true : void 0,
          title,
          "aria-label": title,
          disabled: locked,
          onClick: () => {
            setFailed(false);
            setOpen(true);
          },
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("span", { className: "re-budget-current", "aria-hidden": "true", children: [
              mode && `${mode} `,
              amount
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
              "svg",
              {
                width: "16",
                height: "16",
                viewBox: "0 0 20 20",
                fill: "none",
                stroke: "currentColor",
                strokeWidth: "1.6",
                strokeLinecap: "round",
                "aria-hidden": "true",
                children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("path", { d: "M3 5h14M3 10h14M3 15h14" })
              }
            )
          ]
        }
      ),
      children
    ] });
  }
  const canSet = (view.maximum ?? view.effective ?? 0) > 0;
  const manual = (view.presets ?? legacyPresets).filter((n) => view.maximum == null || n <= view.maximum);
  const choices = [null, ...manual];
  if (view.supportsMax && canSet) choices.push("max");
  const limited = !choices.includes(view.selected);
  const change = async (tokens) => {
    if (locked || saving || !rpc || !route || tokens !== null && !canSet) return;
    if (tokens === view.selected) {
      setOpen(false);
      return;
    }
    setSaving(true);
    setFailed(false);
    try {
      const updated = await request(rpc, route, tokens);
      if (!updated.available || updated.selected !== tokens) throw new Error("Budget was not applied");
      setView(updated);
      setOpen(false);
    } catch {
      setFailed(true);
    } finally {
      setSaving(false);
    }
  };
  const items = choices.map((tokens) => {
    const selected = tokens === view.selected;
    const actual = selected ? view.effective : tokens === null ? view.automatic : tokens === "max" ? view.maximum : tokens;
    return {
      id: String(tokens),
      label: describe(tokens, actual),
      selected,
      disabled: tokens !== null && !canSet,
      onChoose: () => void change(tokens),
      title: actual == null ? t("budget.help") : t("budget.effective", { tokens: actual.toLocaleString() })
    };
  });
  if (limited) items.unshift({
    id: "limited",
    selected: true,
    disabled: true,
    title: t("budget.help"),
    onChoose: () => {
    },
    label: view.effective === null ? t("budget.unknown") : t("budget.limited", { tokens: compact(view.effective) })
  });
  return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(
    "div",
    {
      className: "re-model-pane re-budget-pane",
      ref: list,
      "aria-busy": saving,
      onKeyDown: (event) => {
        if (event.key !== "Escape" && event.key !== "ArrowLeft") return;
        event.preventDefault();
        event.stopPropagation();
        setOpen(false);
      },
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "re-subhead", children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Back, { t, onClick: () => setOpen(false), label: t("budget.back"), title: t("budget.help") }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { children: t("budget.label") })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Choices, { items, className: "re-budget-list", label: t("budget.label"), t, busy: saving || locked }),
        failed && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "re-model-error", role: "alert", children: t("budget.failed") })
      ]
    }
  );
}

// src/client/compat.ts
var MODEL_FIELDS_SLOT = "settings.models.model-fields";
var SLOTS_MEMBERS = ["inject", "register"];
var DIRECTORY_MEMBERS = ["directoryFor"];
var LOCALE_MEMBERS = ["register", "getLocale"];
function memberOf(value, member) {
  if (typeof value !== "object" || value === null) return void 0;
  return value[member];
}
function missingMembers(service, value, members) {
  return members.filter((member) => typeof memberOf(value, member) !== "function").map((member) => `${service}.${member}`);
}
function slotDeclaration(slots, name) {
  const spec = memberOf(slots, "spec");
  const dynamic = memberOf(slots, "specDynamic");
  const lookup = typeof spec === "function" ? spec : dynamic;
  if (typeof lookup !== "function") return "unknown";
  try {
    return lookup.call(slots, name) === void 0 ? "undeclared" : "declared";
  } catch {
    return "unknown";
  }
}
function guidanceAvailable(connection) {
  const rpc = memberOf(connection, "rpc");
  return typeof memberOf(rpc, "call") === "function";
}
function modelRowMessage(state) {
  if (state === "declared") return null;
  if (state === "undeclared") {
    return `${MODEL_FIELDS_SLOT} is not declared, so the inline per-model row cannot be contributed to. The slider, model selection and guidance panels are unaffected`;
  }
  return `this host exposes no slot-declaration lookup, so ${MODEL_FIELDS_SLOT} cannot be confirmed: the inline row registers only if the slot is declared. The slider, model selection and guidance panels are unaffected`;
}
function guidanceMessage(available) {
  return available ? null : "connection.rpc.call is unavailable: the guidance panel cannot fetch a diagnosis from the host half and reports the failure itself. The slider and model selection are unaffected";
}
function clientCapabilities(surface) {
  const missing = [
    ...missingMembers("slots", surface.slots, SLOTS_MEMBERS),
    ...missingMembers("modelDirectories", surface.modelDirectories, DIRECTORY_MEMBERS),
    ...missingMembers("locale", surface.locale, LOCALE_MEMBERS)
  ];
  const modelRow = slotDeclaration(surface.slots, MODEL_FIELDS_SLOT);
  const guidance = guidanceAvailable(surface.connection);
  const degraded = [modelRowMessage(modelRow), guidanceMessage(guidance)].filter((message) => message !== null);
  return { seat: missing.length === 0, guidance, modelRow, missing, degraded };
}
function unsupportedMessage(report) {
  return `dsh-reasoning-effort: client interface incomplete (${report.missing.join(", ")}). These are the members the model seat calls; the row is not registered, and the composer keeps the shipped model selector.`;
}
var LOG_PREFIX = "[dsh-reasoning-effort]";

// src/client/agent-tutorial.en.md
var agent_tutorial_en_default = "# Edit rules\n\n- Read the target model and its route's `api` and `baseURL`. Confirm supported levels and values in the endpoint documentation. Reference levels and snippets are suggestions, not endpoint guarantees; do not guess.\n- Edit only that model's `reasoningEfforts`. Preserve other fields, routes and settings; do not duplicate the provider.\n- Keys: `off`, `minimal`, `low`, `medium`, `high`, `xhigh`, `max`. Values must match the endpoint; omitted levels are unavailable. `off: null` omits the parameter when off. `false` declares no selectable levels, not necessarily no internal reasoning. Never use an empty object.\n- Add `compat` only for `api: openai-completions` with endpoint documentation or a specific error as evidence. A generic 400 error does not justify guessing switches.\n- Save and refresh the model directory; the slider needs at least two levels. Report changes and actual verification. A visible slider proves the declaration was read, not that a real request succeeded.\n";

// src/client/agent-tutorial.zh.md
var agent_tutorial_zh_default = "# \u4FEE\u6539\u8981\u6C42\n\n- \u5148\u8BFB\u76EE\u6807\u6A21\u578B\u53CA\u8DEF\u7531\u7684 `api`\u3001`baseURL`\uFF0C\u6309\u7AEF\u70B9\u6587\u6863\u786E\u8BA4\u5B9E\u9645\u652F\u6301\u7684\u6863\u4F4D\u548C\u503C\u3002\u53C2\u8003\u6863\u4F4D\u4E0E\u5EFA\u8BAE\u7247\u6BB5\u4E0D\u662F\u7AEF\u70B9\u627F\u8BFA\uFF0C\u4E0D\u786E\u5B9A\u65F6\u4E0D\u8981\u731C\u3002\n- \u53EA\u4FEE\u6539\u76EE\u6807\u6A21\u578B\u7684 `reasoningEfforts`\uFF0C\u4FDD\u7559\u5176\u5B83\u5B57\u6BB5\u3001\u8DEF\u7531\u548C\u914D\u7F6E\uFF1B\u4E0D\u8981\u91CD\u590D\u6DFB\u52A0 provider\u3002\n- \u952E\u9650 `off`\u3001`minimal`\u3001`low`\u3001`medium`\u3001`high`\u3001`xhigh`\u3001`max`\uFF0C\u503C\u987B\u4E3A\u7AEF\u70B9\u5B9E\u9645\u53D6\u503C\uFF0C\u672A\u58F0\u660E\u7684\u6863\u4F4D\u4E0D\u53EF\u9009\u3002`off: null` \u8868\u793A\u5173\u95ED\u65F6\u7701\u7565\u53C2\u6570\uFF1B`false` \u8868\u793A\u6CA1\u6709\u53EF\u9009\u6863\u4F4D\uFF0C\u4E0D\u4FDD\u8BC1\u7AEF\u70B9\u5185\u90E8\u5B8C\u5168\u4E0D\u601D\u8003\u3002\u4E0D\u8981\u5199\u7A7A\u5BF9\u8C61\u3002\n- \u4EC5\u5728 `api: openai-completions` \u4E14\u6709\u7AEF\u70B9\u6587\u6863\u6216\u5177\u4F53\u9519\u8BEF\u4F9D\u636E\u65F6\u6DFB\u52A0 `compat`\uFF0C\u4E0D\u8981\u51ED\u901A\u7528 400 \u9519\u8BEF\u731C\u517C\u5BB9\u5F00\u5173\u3002\n- \u4FDD\u5B58\u540E\u5237\u65B0\u6A21\u578B\u76EE\u5F55\uFF0C\u81F3\u5C11\u4E24\u6863\u624D\u663E\u793A\u6ED1\u5757\u3002\u8BF4\u660E\u5B9E\u9645\u6539\u52A8\u4E0E\u9A8C\u8BC1\u7ED3\u679C\uFF1B\u6ED1\u5757\u51FA\u73B0\u53EA\u8BC1\u660E\u76EE\u5F55\u8BFB\u5230\u58F0\u660E\uFF0C\u4E0D\u80FD\u5192\u5145\u771F\u5B9E\u8BF7\u6C42\u9A8C\u6536\u3002\n";

// src/client/index.tsx
var import_jsx_runtime5 = require("react/jsx-runtime");
function loadHostControls() {
  try {
    return require("@deepseek-ai/dsh-client-ui-primitives") ?? {};
  } catch {
    return {};
  }
}
var { Button: HostButton, Switch: HostSwitch, Modal: HostModal } = loadHostControls();
function GuidanceButton({ variant, ...props }) {
  return HostButton ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(HostButton, { type: "button", variant, ...props }) : /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("button", { type: "button", "data-re-variant": variant, ...props });
}
var ADAPT_CHANNEL = "/dsh-reasoning-effort";
function templateSnippet(t, modelIndent) {
  const fieldPrefix = " ".repeat(modelIndent + 2);
  const valuePrefix = " ".repeat(modelIndent + 4);
  return [
    `${fieldPrefix}reasoningEfforts:`,
    `${valuePrefix}low: "low"        # ${t("yaml.keyComment")}`,
    `${valuePrefix}high: "high"      # ${t("yaml.valueComment")}`
  ].join("\n");
}
function configDocumentName(path) {
  return path?.split(/[\\/]/u).at(-1) || "settings.yaml";
}
function guidanceNote(guidance, t) {
  if (guidance.note !== null) return guidance.note;
  if (guidance.noteKey === "glm52") return t("knowledge.glm52");
  if (guidance.noteKey === "kimiK3") return t("knowledge.kimiK3");
  return t("knowledge.unknown");
}
function guidanceWarning(guidance, t) {
  return guidance.warning === "developerRole" ? t("warning.developerRole") : null;
}
function guidanceSnippet(guidance, t) {
  const block = guidance.fieldBlock ?? templateSnippet(t, guidance.modelIndent);
  return guidance.entryHead === null ? block : `${guidance.entryHead}
${block}`;
}
function agentBrief(guidance, snippet, tutorial, warning, t) {
  const facts = [
    t("agent.facts", {
      provider: guidance.provider,
      model: guidance.model,
      path: guidance.settingsPath ?? "-",
      entryPath: guidance.entryPath,
      entryLine: guidance.entryLine,
      current: levelsText(guidance.current, t),
      expected: guidance.matched ? levelsText(guidance.expected, t) : t("level.none")
    }),
    ...warning === null ? [] : [t("agent.warningLine", { warning })]
  ].join("\n");
  return [
    t("agent.intro"),
    "",
    t("agent.factsHeading"),
    facts,
    "",
    tutorial.trim(),
    "",
    `## ${t("agent.snippetHeading")}`,
    "",
    "```yaml",
    snippet,
    "```",
    ""
  ].join("\n");
}
function makeAdaptationService(rpc) {
  if (rpc === void 0) return null;
  const call = async (endpoint, payload) => {
    try {
      const result = await rpc.call(ADAPT_CHANNEL, endpoint, payload);
      return result.ok ? result.value : null;
    } catch {
      return null;
    }
  };
  return {
    diagnose: (provider, model) => call("diagnose", { provider, model })
  };
}
async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const previous = document.activeElement;
    const textarea = document.createElement("textarea");
    try {
      textarea.value = text;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      return document.execCommand("copy");
    } catch {
      return false;
    } finally {
      const restore = document.activeElement === textarea;
      textarea.remove();
      if (restore && previous instanceof HTMLElement && previous.isConnected) previous.focus({ preventScroll: true });
    }
  }
}
var SLOT = "conversation.input.model";
var SETTINGS_SLOT = "settings.general.item";
var ENABLED_STORAGE_KEY = "dsh-reasoning-effort.enabled";
var LEGACY_ENABLED_STORAGE_KEY = "@dsh-external/dsh-reasoning-effort.enabled";
var PALETTE_STORAGE_KEY = "dsh-reasoning-effort.palette";
var STYLE_STORAGE_KEY = "dsh-reasoning-effort.style";
var inject = ["slots", "modelDirectories", "connection", "locale", "remote", "remote.session"];
function readEnabledPreference() {
  try {
    const current = window.localStorage.getItem(ENABLED_STORAGE_KEY);
    const stored = current ?? window.localStorage.getItem(LEGACY_ENABLED_STORAGE_KEY);
    return stored !== "false";
  } catch {
    return true;
  }
}
var enabledPreference = readEnabledPreference();
var enabledListeners = /* @__PURE__ */ new Set();
var enabledStore = {
  getSnapshot: () => enabledPreference,
  subscribe: (listener) => {
    enabledListeners.add(listener);
    return () => enabledListeners.delete(listener);
  },
  set: (enabled, persist = true) => {
    if (enabledPreference === enabled) return;
    enabledPreference = enabled;
    if (persist) {
      try {
        window.localStorage.setItem(ENABLED_STORAGE_KEY, String(enabled));
      } catch {
      }
    }
    enabledListeners.forEach((listener) => listener());
  }
};
function validPalette(id) {
  return /^#[0-9a-f]{6}$/i.test(id) || PALETTES.some((palette) => palette.id === id);
}
function paletteColor(id) {
  return /^#[0-9a-f]{6}$/i.test(id) ? id : paletteOrDefault(id).accent;
}
function appearancePreference(key, fallback, valid) {
  let value = fallback;
  try {
    const stored = window.localStorage.getItem(key);
    if (stored !== null && valid(stored)) value = stored;
  } catch {
  }
  const listeners = /* @__PURE__ */ new Set();
  return {
    getSnapshot: () => value,
    subscribe: (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    set: (id, persist = true) => {
      const next = id !== null && valid(id) ? id : fallback;
      if (value === next) return;
      value = next;
      if (persist) {
        try {
          window.localStorage.setItem(key, next);
        } catch {
        }
      }
      listeners.forEach((listener) => listener());
    }
  };
}
var paletteStore = appearancePreference(PALETTE_STORAGE_KEY, DEFAULT_PALETTE_ID, validPalette);
var styleStore = appearancePreference(STYLE_STORAGE_KEY, "beam", (id) => id === "beam" || id === "particles");
function currentModel(state) {
  if (state.current === null) return void 0;
  const group = state.groups.find((candidate) => candidate.id === state.current?.provider);
  return group?.models.find((candidate) => candidate.id === state.current?.model);
}
function clampIndex(value, count) {
  return Math.max(0, Math.min(count - 1, Math.round(value)));
}
function ParticleTrack({ color }) {
  const canvasRef = (0, import_react5.useRef)(null);
  (0, import_react5.useLayoutEffect)(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const field = new PixelField(canvas, motion);
    field.setColor(color);
    field.setActive(true);
    const resize = new ResizeObserver(() => field.resize());
    resize.observe(canvas);
    const sync = () => field.sync();
    document.addEventListener("visibilitychange", sync);
    motion.addEventListener("change", sync);
    return () => {
      resize.disconnect();
      document.removeEventListener("visibilitychange", sync);
      motion.removeEventListener("change", sync);
      field.setActive(false);
    };
  }, [color]);
  return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("canvas", { ref: canvasRef, className: "re-depth-canvas", "aria-hidden": "true" });
}
function EffortSlider({ palette, particles, levels, selectedPosition, selectedName, mappedEffort, invalidEffort, busy, error, onSelect, onTopChange, t }) {
  const [dragPreview, setPreview] = (0, import_react5.useState)(selectedPosition);
  const [dragging, setDragging] = (0, import_react5.useState)(false);
  const fillId = (0, import_react5.useId)();
  const inputRef = (0, import_react5.useRef)(null);
  const thumbRef = (0, import_react5.useRef)(null);
  const grabOffset = (0, import_react5.useRef)(0);
  const previewFrameRef = (0, import_react5.useRef)(null);
  const previewRef = (0, import_react5.useRef)(selectedPosition);
  const lastPointerXRef = (0, import_react5.useRef)(0);
  const pointerActiveRef = (0, import_react5.useRef)(false);
  const activePointerIdRef = (0, import_react5.useRef)(null);
  const globalPointerMoveRef = (0, import_react5.useRef)(null);
  const globalPointerEndRef = (0, import_react5.useRef)(null);
  const globalPointerCancelRef = (0, import_react5.useRef)(null);
  const count = levels.length;
  const raw = dragging ? dragPreview : selectedPosition;
  const index = clampIndex(raw, count);
  const isTop = (invalidEffort === void 0 || dragging) && index === count - 1 && (!dragging || raw >= count - 1);
  const preview = isTop ? count - 1 : raw;
  const empty = dragging ? preview === 0 : invalidEffort !== void 0 || index === 0;
  const draggingTop = dragging ? isTop : null;
  (0, import_react5.useLayoutEffect)(() => {
    onTopChange?.(draggingTop);
  }, [onTopChange, draggingTop]);
  (0, import_react5.useLayoutEffect)(() => () => onTopChange?.(null), [onTopChange]);
  const commit = (raw2) => {
    const stop = levels[clampIndex(raw2, count)];
    if (!busy && stop !== void 0) onSelect(stop, raw2);
  };
  const rawFromPointer = (input, clientX) => {
    const bounds = input.parentElement?.getBoundingClientRect();
    if (!bounds) return previewRef.current;
    const span = particles && thumbRef.current ? thumbRef.current.offsetWidth : bounds.height;
    const travel = bounds.width - span;
    if (travel <= 0 || levels.length < 2) return previewRef.current;
    const offset = clientX - bounds.left - grabOffset.current - span / 2;
    return Math.max(0, Math.min(1, offset / travel)) * (levels.length - 1);
  };
  const queuePointerPreview = (raw2) => {
    previewRef.current = raw2;
    if (previewFrameRef.current !== null) return;
    previewFrameRef.current = requestAnimationFrame(() => {
      previewFrameRef.current = null;
      setPreview(previewRef.current);
    });
  };
  const beginDragging = (input, pointerId, clientX) => {
    if (pointerActiveRef.current) return;
    const thumb = thumbRef.current?.getBoundingClientRect();
    grabOffset.current = thumb && clientX >= thumb.left && clientX <= thumb.right ? clientX - (thumb.left + thumb.width / 2) : 0;
    pointerActiveRef.current = true;
    activePointerIdRef.current = pointerId;
    setDragging(true);
    lastPointerXRef.current = clientX;
    previewRef.current = rawFromPointer(input, clientX);
    setPreview(previewRef.current);
    try {
      if (!input.hasPointerCapture(pointerId)) input.setPointerCapture(pointerId);
    } catch {
    }
  };
  const moveDragging = (input, pointerId, clientX) => {
    if (!pointerActiveRef.current || activePointerIdRef.current !== pointerId) return;
    lastPointerXRef.current = clientX;
    queuePointerPreview(rawFromPointer(input, clientX));
  };
  const endDrag = (input, pointerId) => {
    if (pointerId !== void 0 && activePointerIdRef.current !== pointerId) return;
    if (previewFrameRef.current !== null) cancelAnimationFrame(previewFrameRef.current);
    previewFrameRef.current = null;
    pointerActiveRef.current = false;
    activePointerIdRef.current = null;
    setDragging(false);
    if (input !== null && pointerId !== void 0 && input.hasPointerCapture(pointerId)) {
      input.releasePointerCapture(pointerId);
    }
  };
  const stopDragging = (input, pointerId, clientX) => {
    if (!pointerActiveRef.current) return;
    if (pointerId !== void 0 && activePointerIdRef.current !== pointerId) return;
    const raw2 = clientX === void 0 || clientX === lastPointerXRef.current ? previewRef.current : rawFromPointer(input, clientX);
    endDrag(input, pointerId);
    commit(raw2);
  };
  globalPointerMoveRef.current = (event) => {
    const input = inputRef.current;
    if (input !== null) moveDragging(input, event.pointerId, event.clientX);
  };
  globalPointerEndRef.current = (event) => {
    const input = inputRef.current;
    if (input !== null) stopDragging(input, event.pointerId, event.clientX);
  };
  globalPointerCancelRef.current = (event) => {
    endDrag(inputRef.current, event.pointerId);
  };
  (0, import_react5.useEffect)(() => {
    const move = (event) => globalPointerMoveRef.current?.(event);
    const end = (event) => globalPointerEndRef.current?.(event);
    const cancel = (event) => globalPointerCancelRef.current?.(event);
    window.addEventListener("pointermove", move, true);
    window.addEventListener("pointerup", end, true);
    window.addEventListener("pointercancel", cancel, true);
    return () => {
      if (previewFrameRef.current !== null) cancelAnimationFrame(previewFrameRef.current);
      window.removeEventListener("pointermove", move, true);
      window.removeEventListener("pointerup", end, true);
      window.removeEventListener("pointercancel", cancel, true);
    };
  }, []);
  const onKeyDown = (event) => {
    const current = clampIndex(Number(event.currentTarget.value), levels.length);
    let target;
    if (event.key === "ArrowLeft" || event.key === "ArrowDown" || event.key === "PageDown") {
      target = Math.max(0, current - 1);
    } else if (event.key === "ArrowRight" || event.key === "ArrowUp" || event.key === "PageUp") {
      target = Math.min(levels.length - 1, current + 1);
    } else if (event.key === "Home") {
      target = 0;
    } else if (event.key === "End") {
      target = levels.length - 1;
    }
    if (target === void 0) return;
    event.preventDefault();
    commit(target);
  };
  const style = { "--re-ratio": preview / (count - 1) };
  const previewStop = levels[index];
  const previewName = dragging ? displayLevelName(previewStop.rung, t) : selectedName;
  const mapped = dragging ? previewStop.send : mappedEffort;
  const actualLabel = mapped === void 0 ? void 0 : t("effort.actual", { effort: mapped });
  const valueText = actualLabel === void 0 ? previewName : `${previewName} \xB7 ${actualLabel}`;
  const title = error !== null ? t("effort.failed", { error }) : invalidEffort !== void 0 && !dragging ? t("effort.reselect", { effort: invalidEffort }) : t("effort.title", { effort: valueText });
  return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
    "div",
    {
      className: `re-effort re-depth has-readout${dragging ? " is-dragging" : ""}${busy ? " is-busy" : ""}${error === null ? "" : " is-error"}`,
      "data-palette": palette,
      "data-top": isTop ? "true" : void 0,
      title,
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "re-depth-header", "aria-hidden": "true", children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "re-depth-label", children: t("effort.label") }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "re-depth-value", title: previewName, children: previewName }),
          mapped !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("span", { className: "re-depth-mapping", title: actualLabel, children: [
            "\u2192 ",
            mapped
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "re-depth-speed", "aria-hidden": "true", children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { children: t("effort.faster") }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { children: t("effort.smarter") })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
          "div",
          {
            className: "re-depth-slider",
            "data-particles": particles || void 0,
            "data-top": isTop ? "true" : void 0,
            "data-empty": empty ? "true" : void 0,
            style,
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("svg", { className: "re-depth-track", "aria-hidden": "true", focusable: "false", children: [
                /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("defs", { children: /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("linearGradient", { id: fillId, children: [
                  /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("stop", { offset: "0%", stopOpacity: "var(--re-tint-low)" }),
                  /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("stop", { offset: "50%", stopOpacity: "var(--re-tint-mid)" }),
                  /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("stop", { offset: "100%" })
                ] }) }),
                /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("rect", { width: "100%", height: "100%", fill: `url(#${fillId})` })
              ] }),
              particles && isTop && /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(ParticleTrack, { color: paletteColor(palette) }),
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
                "input",
                {
                  ref: inputRef,
                  className: "re-depth-input",
                  type: "range",
                  min: "0",
                  max: count - 1,
                  step: "0.01",
                  value: preview,
                  disabled: busy,
                  "aria-label": t("effort.label"),
                  "aria-valuetext": valueText,
                  onChange: (event) => {
                    if (!pointerActiveRef.current) commit(Number(event.currentTarget.value));
                  },
                  onPointerDown: (event) => {
                    event.preventDefault();
                    event.currentTarget.focus();
                    beginDragging(event.currentTarget, event.pointerId, event.clientX);
                  },
                  onBlur: (event) => {
                    stopDragging(event.currentTarget);
                  },
                  onKeyDown
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { ref: thumbRef, className: "re-depth-thumb", "aria-hidden": "true" })
            ]
          }
        ),
        error === null ? null : /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "re-effort-sr", role: "status", children: error })
      ]
    }
  );
}
function visualChoiceKey(sessionId, provider, model) {
  return "dsh-reasoning-effort.rung." + JSON.stringify([sessionId, provider, model]);
}
function readVisualChoice(key) {
  let raw = null;
  try {
    raw = window.localStorage.getItem(key);
    if (raw?.startsWith("{")) {
      const value = JSON.parse(raw);
      if (typeof value?.rung === "string") {
        return {
          rung: value.rung,
          position: Number.isFinite(value.position) ? value.position : void 0,
          effort: typeof value.effort === "string" ? value.effort : void 0
        };
      }
    }
  } catch {
  }
  return raw === null ? null : { rung: raw };
}
function ModelSeat(props) {
  const runtime = props;
  if (!props.setTeamEnabled || !HostSwitch || !HostModal || typeof runtime.useProjection !== "function" || typeof runtime.useSession !== "function" || typeof runtime.useSessions !== "function") {
    return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(AdvancedModelSelect, { ...props });
  }
  return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
    ModelSeatWithTeam,
    {
      ...runtime,
      Switch: HostSwitch,
      Modal: HostModal,
      setTeamEnabled: props.setTeamEnabled
    },
    props.sessionId
  );
}
function ModelSeatWithTeam({
  useProjection,
  useSession,
  useSessions,
  setTeamEnabled,
  Switch,
  Modal,
  ...props
}) {
  const team = useProjection("agentTeam");
  const selection = useProjection("modelSelection");
  const addressedChild = useSession((snapshot) => Boolean(snapshot.subagent));
  const listedChild = useSessions((state) => state.byId[props.sessionId]?.origin === "subagent");
  const [pending2, setPending] = (0, import_react5.useState)(false);
  const [confirming, setConfirming] = (0, import_react5.useState)(false);
  const [failure, setFailure] = (0, import_react5.useState)(null);
  const { t } = props;
  if (typeof team?.enabled !== "boolean" || addressedChild || listedChild) return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(AdvancedModelSelect, { ...props });
  const save = async (enabled) => {
    if (pending2) return;
    setPending(true);
    setFailure(null);
    try {
      await setTeamEnabled(enabled);
      setConfirming(false);
    } catch (error) {
      setFailure(t("team.failed", { message: error instanceof Error ? error.message : String(error) }));
    } finally {
      setPending(false);
    }
  };
  const cancel = () => {
    if (pending2) return;
    setConfirming(false);
    setFailure(null);
  };
  return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(import_jsx_runtime5.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(AdvancedModelSelect, { ...props, teamOption: (locked, dismiss) => /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(import_jsx_runtime5.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "re-team-row", children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "re-team-full", children: t("team.toggle") }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "re-team-short", title: t("team.toggle"), children: t("team.short") }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
          Switch,
          {
            checked: team.enabled,
            label: t("team.toggle"),
            title: t("team.help"),
            disabled: locked || pending2 || selection === void 0,
            onChange: (enabled) => {
              if (!enabled && selection?.lastUsed != null) {
                dismiss();
                setFailure(null);
                setConfirming(true);
              } else void save(enabled);
            }
          }
        )
      ] }),
      failure ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "re-model-error", role: "status", children: failure }) : null
    ] }) }),
    confirming ? /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
      Modal,
      {
        open: true,
        tone: "warning",
        title: t("team.disableTitle"),
        closeLabel: t("team.close"),
        onClose: cancel,
        footer: /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(import_jsx_runtime5.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(GuidanceButton, { variant: "outline", disabled: pending2, "data-modal-autofocus": true, onClick: cancel, children: t("team.cancel") }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(GuidanceButton, { variant: "primary", disabled: pending2, onClick: () => void save(false), children: t("team.disable") })
        ] }),
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("p", { children: t("team.disableNotice") }),
          failure ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("p", { role: "alert", className: "re-model-error", children: failure }) : null
        ]
      }
    ) : null
  ] });
}
function AdvancedModelSelect({
  sessionId,
  locked,
  available,
  controller,
  directory,
  load,
  select,
  adapt,
  agentTutorial,
  teamOption,
  contextBudgetRpc,
  t
}) {
  const state = (0, import_react5.useSyncExternalStore)(
    (notify) => directory.subscribe(notify),
    () => directory.getSnapshot()
  );
  const [open, setOpen] = (0, import_react5.useState)(false);
  const [modelsOpen, setModelsOpen] = (0, import_react5.useState)(false);
  const [guidanceResult, setGuidanceResult] = (0, import_react5.useState)(null);
  const [guidanceBusy, setGuidanceBusy] = (0, import_react5.useState)(false);
  const [guidanceFailed, setGuidanceFailed] = (0, import_react5.useState)(false);
  const [panelOpen, setPanelOpen] = (0, import_react5.useState)(false);
  const palette = (0, import_react5.useSyncExternalStore)(paletteStore.subscribe, paletteStore.getSnapshot);
  const particles = (0, import_react5.useSyncExternalStore)(styleStore.subscribe, styleStore.getSnapshot) === "particles";
  const [draggingTop, setDraggingTop] = (0, import_react5.useState)(null);
  const [dshTheme, setDshTheme] = (0, import_react5.useState)("light");
  const [reducedMotion, setReducedMotion] = (0, import_react5.useState)(false);
  (0, import_react5.useLayoutEffect)(() => {
    if (!open) return;
    const body = document.body;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      setDshTheme(body.hasAttribute("data-ds-dark-theme") ? "dark" : "light");
      setReducedMotion(motion.matches);
    };
    sync();
    const observer = new MutationObserver(sync);
    observer.observe(body, { attributes: true, attributeFilter: ["data-ds-dark-theme"] });
    motion.addEventListener("change", sync);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", sync);
    };
  }, [open]);
  const [effortRequest, setEffortRequest] = (0, import_react5.useState)(null);
  const activeRequest = effortRequest?.directory === controller && effortRequest.provider === state.current?.provider && effortRequest.model === state.current.model ? effortRequest : null;
  const busy = activeRequest?.saving === true || state.status === "loading" || state.status === "selecting";
  const guideWasOpen = (0, import_react5.useRef)(false);
  const listWasOpen = (0, import_react5.useRef)(false);
  const rootRef = (0, import_react5.useRef)(null);
  const triggerRef = (0, import_react5.useRef)(null);
  const menuRef = (0, import_react5.useRef)(null);
  (0, import_react5.useLayoutEffect)(() => {
    if (!open || rootRef.current === null || menuRef.current === null) return;
    return positionModelMenu(rootRef.current, menuRef.current);
  }, [open, modelsOpen]);
  (0, import_react5.useLayoutEffect)(() => {
    const menu = menuRef.current;
    if (open && menu) {
      if (panelOpen !== guideWasOpen.current) {
        menu.querySelector(panelOpen ? ".re-adapt-cancel" : ".re-adapt-open")?.focus();
      }
      const active = document.activeElement;
      const lostFocus = active === document.body || menu.contains(active) && active?.matches(":disabled");
      if (modelsOpen && (!listWasOpen.current || lostFocus)) {
        const selected = menu.querySelector('[role="radio"][aria-checked="true"]:enabled');
        const first = menu.querySelector('[role="radio"]:enabled');
        const target = selected ?? first ?? menu.querySelector(".re-model-back");
        target?.focus();
      } else if (!modelsOpen && listWasOpen.current) {
        const row = menu.querySelector(".re-model-row:enabled");
        const target = row ?? triggerRef.current;
        target?.focus();
      }
    }
    listWasOpen.current = open && modelsOpen;
    guideWasOpen.current = open && panelOpen;
  }, [open, modelsOpen, busy, panelOpen]);
  const choice = currentModel(state);
  const offered = choice?.reasoning?.efforts.map((level) => level.id) ?? [];
  const levels = effortStops(offered);
  const preferenceKey = visualChoiceKey(sessionId, state.current?.provider, state.current?.model);
  const visualPreference = (0, import_react5.useRef)(null);
  if (visualPreference.current?.key !== preferenceKey) {
    visualPreference.current = { key: preferenceKey, choice: readVisualChoice(preferenceKey) };
  }
  const projected = state.current?.reasoningEffort ?? choice?.reasoning?.defaultEffort;
  const awaitingProjection = activeRequest !== null && activeRequest.error === void 0 && state.status !== "error" && projected === activeRequest.previous && projected !== activeRequest.send && offered.includes(activeRequest.send);
  const selectedEffort = awaitingProjection ? activeRequest.send : state.current?.reasoningEffort;
  (0, import_react5.useEffect)(() => {
    if (effortRequest && (!activeRequest || !effortRequest.saving && !awaitingProjection && (effortRequest.error === void 0 || projected !== effortRequest.previous))) {
      setEffortRequest(null);
    }
  }, [effortRequest, activeRequest, awaitingProjection, projected]);
  const invalidEffort = choice === void 0 ? void 0 : unsupportedEffort(selectedEffort, choice.reasoning?.efforts);
  const effective = selectedEffort ?? choice?.reasoning?.defaultEffort;
  const preferredChoice = activeRequest && activeRequest.error === void 0 ? activeRequest.choice : visualPreference.current.choice;
  const preferred = levels.findIndex((stop) => stop.rung === preferredChoice?.rung && stop.send === effective && (preferredChoice.effort === void 0 || preferredChoice.effort === stop.send));
  const selectedIndex = preferred >= 0 ? preferred : Math.max(0, levels.findIndex((stop) => stop.rung === effective));
  const position = preferredChoice?.position;
  const selectedPosition = position !== void 0 && position >= 0 && position <= levels.length - 1 && Math.round(position) === preferred ? position : selectedIndex;
  const settledTop = levels.length >= 2 && invalidEffort === void 0 && selectedPosition === levels.length - 1;
  const beamActive = !particles && !modelsOpen && !panelOpen && levels.length >= 2 && (draggingTop ?? settledTop);
  const visualId = preferred >= 0 ? preferredChoice?.rung : effective;
  const effortName = invalidEffort !== void 0 ? t("effort.invalid", { effort: invalidEffort }) : visualId == null ? t("model.defaultEffort") : displayLevelName(visualId, t);
  const modelLabel = choice?.name ?? state.current?.model ?? t("model.select");
  const provider = state.current?.provider;
  const modelId = state.current?.model;
  const guidance = guidanceResult?.provider === provider && guidanceResult?.model === modelId ? guidanceResult : null;
  const localizedNote = guidance === null ? "" : guidanceNote(guidance, t);
  const localizedWarning = guidance === null ? null : guidanceWarning(guidance, t);
  const localizedSnippet = guidance === null ? "" : guidanceSnippet(guidance, t);
  (0, import_react5.useEffect)(() => {
    if (!available) return;
    load();
  }, [available, load]);
  (0, import_react5.useEffect)(() => {
    if (!open) return;
    const closeOutside = (event) => {
      if (!rootRef.current?.contains(event.target)) {
        setOpen(false);
        setPanelOpen(false);
        setModelsOpen(false);
      }
    };
    document.addEventListener("mousedown", closeOutside);
    return () => document.removeEventListener("mousedown", closeOutside);
  }, [open]);
  (0, import_react5.useEffect)(() => {
    setGuidanceResult(null);
    setPanelOpen(false);
    if (provider === void 0 || modelId === void 0) {
      setGuidanceBusy(false);
      setGuidanceFailed(false);
      return;
    }
    if (adapt === null) {
      setGuidanceBusy(false);
      setGuidanceFailed(true);
      return;
    }
    let cancelled = false;
    setGuidanceBusy(true);
    setGuidanceFailed(false);
    adapt.diagnose(provider, modelId).then((result) => {
      if (cancelled) return;
      setGuidanceResult(result);
      setGuidanceFailed(result === null);
      setGuidanceBusy(false);
      if (result === null || !result.needsGuide) setPanelOpen(false);
    }, () => {
      if (cancelled) return;
      setGuidanceResult(null);
      setGuidanceFailed(true);
      setGuidanceBusy(false);
    });
    return () => {
      cancelled = true;
    };
  }, [adapt, provider, modelId]);
  if (!available) return null;
  const close = (restoreFocus = false) => {
    setOpen(false);
    setPanelOpen(false);
    setModelsOpen(false);
    if (restoreFocus) queueMicrotask(() => triggerRef.current?.focus());
  };
  const onKeyDown = (event) => {
    if (event.key !== "Escape" || !open) return;
    event.preventDefault();
    event.stopPropagation();
    if (modelsOpen) setModelsOpen(false);
    else if (panelOpen) setPanelOpen(false);
    else close(true);
  };
  const chooseEffort = async (stop, position2) => {
    const current = state.current;
    if (!current || busy || awaitingProjection) return;
    const request2 = {
      directory: controller,
      provider: current.provider,
      model: current.model,
      choice: { rung: stop.rung, position: position2, effort: stop.send },
      send: stop.send,
      previous: projected,
      saving: true
    };
    setEffortRequest(request2);
    try {
      const fresh = await controller.load();
      const freshStops = effortStops(currentModel(fresh)?.reasoning?.efforts.map((level) => level.id) ?? []);
      if (fresh.current?.provider !== request2.provider || fresh.current.model !== request2.model || !freshStops.some((candidate) => candidate.rung === stop.rung && candidate.send === stop.send)) {
        throw new Error(t("effort.choicesChanged"));
      }
      requireAcceptedSelection(await controller.select({
        provider: request2.provider,
        model: request2.model,
        reasoningEffort: stop.send
      }));
      if (visualPreference.current?.key === preferenceKey) visualPreference.current.choice = request2.choice;
      try {
        window.localStorage.setItem(preferenceKey, JSON.stringify(request2.choice));
      } catch {
      }
      setEffortRequest((latest) => latest === request2 ? { ...request2, saving: false } : latest);
    } catch (cause) {
      const error = cause instanceof Error ? cause.message : String(cause);
      setEffortRequest((latest) => latest === request2 ? { ...request2, saving: false, error } : latest);
    }
  };
  const chooseModel = async (provider2, model) => {
    if (state.current?.provider === provider2 && state.current.model === model.id) {
      setModelsOpen(false);
      return;
    }
    const saved = readVisualChoice(visualChoiceKey(sessionId, provider2, model.id));
    const restored = saved === null ? void 0 : effortStops(model.reasoning?.efforts.map((level) => level.id) ?? []).find((stop) => stop.rung === saved.rung && (saved.effort === void 0 || saved.effort === stop.send));
    const reasoningEffort = restored?.send ?? model.reasoning?.defaultEffort;
    const accepted = await select({
      provider: provider2,
      model: model.id,
      ...reasoningEffort === void 0 ? {} : { reasoningEffort }
    });
    if (accepted) setModelsOpen(false);
  };
  const recoveryEffort = choice?.reasoning?.defaultEffort ?? choice?.reasoning?.efforts[0]?.id;
  const invalidEffortNotice = invalidEffort === void 0 ? null : /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "re-model-error", role: "alert", children: [
    t("effort.reselect", { effort: invalidEffort }),
    /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("button", { type: "button", disabled: busy, onClick: () => {
      if (state.current === null) return;
      void select({
        provider: state.current.provider,
        model: state.current.model,
        ...recoveryEffort === void 0 ? {} : { reasoningEffort: recoveryEffort }
      });
    }, children: t("effort.use", { effort: recoveryEffort ?? t("model.defaultEffort") }) })
  ] });
  return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
    "div",
    {
      ref: rootRef,
      className: "re-model-root",
      "data-palette": palette,
      style: palette === DEFAULT_PALETTE_ID || palette.startsWith("#") ? { "--re-accent": paletteColor(palette) } : void 0,
      onKeyDown,
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
          "button",
          {
            ref: triggerRef,
            type: "button",
            className: "re-model-trigger",
            "aria-label": t("model.aria", { model: modelLabel, effort: effortName }),
            "aria-haspopup": "dialog",
            "aria-expanded": open,
            title: `${modelLabel} \xB7 ${effortName}`,
            disabled: locked,
            onClick: () => {
              if (open) close();
              else {
                setOpen(true);
                setModelsOpen(false);
                load();
              }
            },
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "re-model-name", children: modelLabel }),
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "re-model-effort", children: effortName }),
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Chevron, {})
            ]
          }
        ),
        open ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { ref: menuRef, className: "re-model-menu-shell", children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
          Wo,
          {
            size: "pulse-inner",
            colorVariant: "colorful",
            strength: 0.7,
            borderRadius: 16,
            theme: dshTheme,
            active: beamActive,
            "data-re-lit": beamActive ? "" : void 0,
            duration: reducedMotion ? 0 : void 0,
            css: BEAM_CSS,
            className: "re-model-menu-beam",
            children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
              "div",
              {
                className: "re-model-menu",
                "data-guidance-card": !modelsOpen && guidance?.needsGuide ? "true" : void 0,
                "data-guidance-expanded": !modelsOpen && guidance?.needsGuide && panelOpen ? "true" : void 0,
                "data-depth-card": !modelsOpen && levels.length >= 2 && !guidance?.needsGuide ? "true" : void 0,
                role: "dialog",
                "aria-label": t("model.menuAria"),
                "aria-busy": busy,
                children: modelsOpen ? /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "re-model-pane", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "re-subhead", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Back, { t, onClick: () => setModelsOpen(false) }),
                    /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { children: t("model.select") })
                  ] }),
                  /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
                    Choices,
                    {
                      label: t("model.select"),
                      t,
                      busy,
                      className: "re-model-list",
                      search: t("model.search"),
                      empty: state.status === "loading" ? t("model.loading") : state.groups.some((g) => g.models.length) ? t("model.empty") : t("model.none"),
                      items: state.groups.flatMap((group) => group.models.map((model) => ({
                        id: JSON.stringify([group.id, model.id]),
                        label: model.name,
                        detail: group.name,
                        title: [model.name, group.name, model.description].filter(Boolean).join("\n"),
                        selected: state.current?.provider === group.id && state.current.model === model.id,
                        onChoose: () => void chooseModel(group.id, model)
                      })))
                    }
                  ),
                  invalidEffortNotice,
                  state.error === null ? null : /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "re-model-error", children: state.error })
                ] }) : /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
                  ContextBudgetMenu,
                  {
                    rpc: contextBudgetRpc,
                    hideTrigger: panelOpen,
                    route: provider && modelId ? { sessionId, provider, model: modelId } : void 0,
                    locked: locked || busy || awaitingProjection,
                    t,
                    children: [
                      guidance?.needsGuide && !panelOpen ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "re-adapt-heading", children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "re-adapt-title", title: guidance.reason === "missing" ? t("effort.unavailable") : t("guidance.mismatch"), children: guidance.reason === "missing" ? t("guidance.noLevels") : t("guidance.levelMismatch") }) }) : null,
                      /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "re-model-content", children: [
                        !panelOpen && /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "re-model-body", children: [
                          levels.length >= 2 ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
                            EffortSlider,
                            {
                              palette,
                              particles,
                              levels,
                              selectedPosition,
                              selectedName: effortName,
                              mappedEffort: effective !== void 0 && offered.includes(effective) ? effective : void 0,
                              invalidEffort,
                              busy: busy || awaitingProjection,
                              error: activeRequest?.error ?? state.error,
                              onSelect: chooseEffort,
                              onTopChange: setDraggingTop,
                              t
                            },
                            JSON.stringify([provider, modelId, ...offered])
                          ) : !guidance?.needsGuide ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "re-model-status", children: t("effort.unavailable") }) : null,
                          teamOption?.(locked || busy || awaitingProjection, () => {
                            close();
                            triggerRef.current?.focus();
                          }),
                          guidanceFailed ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "re-model-status", role: "status", children: t("guidance.unavailable") }) : null
                        ] }),
                        guidance?.needsGuide && panelOpen && /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(GuidePages, { t, back: () => setPanelOpen(false), children: /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "re-adapt", children: [
                          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "re-adapt-copy", children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "re-adapt-desc", children: guidance.matched ? t("guidance.matched", {
                            expected: levelsText(guidance.expected, t),
                            current: levelsText(guidance.current, t),
                            note: localizedNote
                          }) : t("guidance.unmatched", {
                            current: levelsText(guidance.current, t),
                            note: localizedNote
                          }) }) }),
                          guidance.matched ? /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "re-adapt-panel-line", children: [
                            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "re-adapt-arrow", children: levelsText(guidance.current, t) }),
                            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { "aria-hidden": "true", children: "\u2192" }),
                            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "re-adapt-arrow", children: levelsText(guidance.expected, t) })
                          ] }) : null,
                          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "re-adapt-howto", children: t("guidance.howto") }),
                          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "re-adapt-switch-intro", children: t("guidance.switch.intro") }),
                          /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("ul", { className: "re-adapt-switches", children: [
                            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("li", { children: t("guidance.switch.thinkingFormat") }),
                            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("li", { children: t("guidance.switch.reasoningEffort") }),
                            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("li", { children: t("guidance.switch.developerRole") }),
                            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("li", { children: t("guidance.switch.replay") })
                          ] }),
                          localizedWarning === null ? null : /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "re-adapt-warning", children: localizedWarning }),
                          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "re-adapt-label", children: t("guidance.paste") }),
                          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("pre", { className: "re-adapt-yaml", children: localizedSnippet }),
                          /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "re-adapt-steps", children: [
                            /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("span", { children: [
                              t("guidance.step1.open"),
                              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("code", { children: configDocumentName(guidance.settingsPath) }),
                              guidance.settingsPath === null ? "" : t("guidance.step1.path", { path: guidance.settingsPath }),
                              t("guidance.step1.find"),
                              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("code", { children: guidance.entryPath }),
                              t("guidance.step1.list"),
                              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("code", { children: guidance.entryLine }),
                              t("guidance.step1.end")
                            ] }),
                            guidance.mode === "replace" ? /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("span", { children: [
                              t("guidance.step2.replacePrefix"),
                              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("code", { children: guidance.entryLine }),
                              t("guidance.step2.replaceSuffix")
                            ] }) : /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("span", { children: [
                              t("guidance.step2.insertPrefix"),
                              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("code", { children: "id" }),
                              t("guidance.step2.insertSuffix")
                            ] }),
                            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { children: t("guidance.step3") })
                          ] })
                        ] }) }),
                        guidance?.needsGuide ? panelOpen ? /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "re-adapt-actions", children: [
                          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
                            CopyButton,
                            {
                              className: "re-adapt-apply",
                              variant: "primary",
                              label: t("guidance.copy"),
                              disabled: busy || guidanceBusy,
                              text: () => localizedSnippet,
                              t
                            }
                          ),
                          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
                            CopyButton,
                            {
                              className: "re-adapt-agent",
                              variant: "outline",
                              label: t("agent.copy"),
                              disabled: busy || guidanceBusy,
                              text: () => agentBrief(guidance, localizedSnippet, agentTutorial(), localizedWarning, t),
                              t
                            }
                          )
                        ] }) : /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "re-adapt-open-row", children: [
                          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(GuidanceButton, { variant: "primary", className: "re-adapt-open", onClick: () => setPanelOpen(true), children: guidanceBusy ? t("guidance.checking") : t("guidance.open") }),
                          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
                            CopyButton,
                            {
                              className: "re-adapt-agent",
                              variant: "outline",
                              label: t("agent.copy"),
                              disabled: busy || guidanceBusy,
                              text: () => agentBrief(guidance, localizedSnippet, agentTutorial(), localizedWarning, t),
                              t
                            }
                          )
                        ] }) : null,
                        !panelOpen && /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
                          "button",
                          {
                            type: "button",
                            className: "re-model-row",
                            disabled: busy,
                            onClick: () => setModelsOpen(true),
                            children: [
                              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "re-model-row-name", children: modelLabel }),
                              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "re-model-row-effort", children: effortName }),
                              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Chevron, {})
                            ]
                          }
                        ),
                        invalidEffortNotice,
                        state.error !== null ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "re-model-error", children: state.error }) : null
                      ] })
                    ]
                  },
                  preferenceKey
                )
              }
            )
          }
        ) }) : null
      ]
    }
  );
}
function CopyButton({ text, label, t, ...button }) {
  const [feedback, setFeedback] = (0, import_react5.useState)(null);
  const attempt = (0, import_react5.useRef)(0);
  (0, import_react5.useEffect)(() => {
    if (!feedback) return;
    const timer = window.setTimeout(() => setFeedback(null), 2400);
    return () => window.clearTimeout(timer);
  }, [feedback]);
  const copy = async () => {
    const current = ++attempt.current;
    const ok = await copyText(text());
    if (current === attempt.current) setFeedback({ ok });
  };
  return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(GuidanceButton, { ...button, "aria-label": label, onClick: () => void copy(), children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { "aria-live": "polite", "aria-atomic": "true", children: feedback === null ? label : t(feedback.ok ? "guidance.copied" : "guidance.copyFailed") }) });
}
function ReasoningEffortSetting({ t }) {
  const enabled = (0, import_react5.useSyncExternalStore)(enabledStore.subscribe, enabledStore.getSnapshot);
  return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "re-setting-row", children: [
    /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "re-setting-copy", children: [
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "re-setting-title", children: t("settings.effort.title") }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "re-setting-description", children: t("settings.effort.description") })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "re-setting-control", children: HostSwitch ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(HostSwitch, { checked: enabled, label: t("settings.effort.aria"), onChange: (value) => enabledStore.set(value) }) : /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
      "button",
      {
        type: "button",
        role: "switch",
        "aria-label": t("settings.effort.aria"),
        "aria-checked": enabled,
        className: `re-setting-switch${enabled ? " is-on" : ""}`,
        onClick: () => enabledStore.set(!enabled),
        children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "re-setting-switch-knob", "aria-hidden": "true" })
      }
    ) })
  ] });
}
function SliderStyleSetting({ t }) {
  const enabled = (0, import_react5.useSyncExternalStore)(enabledStore.subscribe, enabledStore.getSnapshot);
  const selected = (0, import_react5.useSyncExternalStore)(styleStore.subscribe, styleStore.getSnapshot);
  const label = t("settings.style.title");
  return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "re-setting-row re-slider-style", children: [
    /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "re-setting-title", children: label }),
    /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Choices, { t, label, segmented: true, busy: !enabled, items: [
      { id: "beam", label: t("settings.style.beam"), selected: selected === "beam", onChoose: () => styleStore.set("beam") },
      { id: "particles", label: t("settings.style.particles"), selected: selected === "particles", onChoose: () => styleStore.set("particles") }
    ] })
  ] });
}
function PaletteSetting({ t }) {
  const enabled = (0, import_react5.useSyncExternalStore)(enabledStore.subscribe, enabledStore.getSnapshot);
  const selected = (0, import_react5.useSyncExternalStore)(paletteStore.subscribe, paletteStore.getSnapshot);
  const [expanded, setExpanded] = (0, import_react5.useState)(false);
  const open = expanded && enabled;
  const trigger = (0, import_react5.useRef)(null);
  const tray = (0, import_react5.useRef)(null);
  const picker = (0, import_react5.useRef)(null);
  const custom = selected.startsWith("#");
  const restoreFocus = (0, import_react5.useRef)(false);
  const close = () => {
    restoreFocus.current = true;
    setExpanded(false);
  };
  (0, import_react5.useLayoutEffect)(() => {
    if (!open) {
      if (restoreFocus.current) trigger.current?.focus({ preventScroll: true });
      restoreFocus.current = false;
      setExpanded(false);
      return;
    }
    const node = tray.current;
    const colour = picker.current;
    node.querySelector('[aria-checked="true"]')?.focus({ preventScroll: true });
    const outside = (event) => {
      if (!node.contains(event.target)) setExpanded(false);
    };
    const escape = (event) => {
      if (event.key !== "Escape") return;
      event.preventDefault();
      event.stopPropagation();
      close();
    };
    const commit = () => {
      paletteStore.set(colour.value.toLowerCase());
      close();
    };
    document.addEventListener("pointerdown", outside, true);
    document.addEventListener("focusin", outside, true);
    document.addEventListener("keydown", escape, true);
    colour.addEventListener("change", commit);
    return () => {
      document.removeEventListener("pointerdown", outside, true);
      document.removeEventListener("focusin", outside, true);
      document.removeEventListener("keydown", escape, true);
      colour.removeEventListener("change", commit);
    };
  }, [open]);
  const navigate = (event) => {
    if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End"].includes(event.key)) return;
    const buttons = Array.from(tray.current.querySelectorAll("[role=radio]"));
    const current = buttons.indexOf(event.target);
    if (current < 0) return;
    event.preventDefault();
    const step = ["ArrowLeft", "ArrowUp"].includes(event.key) ? -1 : 1;
    const next = event.key === "Home" ? 0 : event.key === "End" ? buttons.length - 1 : (current + step + buttons.length) % buttons.length;
    buttons[next].focus();
  };
  return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "re-setting-row re-colours", "data-open": open, children: [
    /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "re-setting-title", children: t("settings.palette.title") }),
    /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "re-palette", style: { "--re-colour": paletteColor(selected) }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
        "button",
        {
          type: "button",
          ref: trigger,
          className: "re-palette-trigger",
          "aria-expanded": open,
          "aria-label": t("settings.palette.aria"),
          disabled: !enabled,
          onClick: () => setExpanded(true),
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("span", { className: "re-bars", "aria-hidden": "true", children: [
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("i", {}),
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("i", {}),
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("i", {})
            ] }),
            t("settings.palette.label")
          ]
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "re-palette-picker", hidden: !open, ref: tray, onKeyDown: navigate, children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { role: "radiogroup", "aria-label": t("settings.palette.aria"), children: [
          PALETTES.map((palette) => /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
            "button",
            {
              type: "button",
              role: "radio",
              className: "re-palette-swatch",
              "aria-checked": palette.id === selected,
              tabIndex: palette.id === selected ? 0 : -1,
              "aria-label": t(palette.labelKey),
              title: t(palette.labelKey),
              disabled: !enabled,
              style: { "--re-dot": palette.accent },
              onClick: () => {
                paletteStore.set(palette.id);
                close();
              }
            },
            palette.id
          )),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "re-tray-divider", "aria-hidden": "true" }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
            "button",
            {
              type: "button",
              role: "radio",
              "aria-checked": custom,
              tabIndex: custom ? 0 : -1,
              className: "re-custom-palette",
              disabled: !enabled,
              "aria-label": t("settings.palette.custom"),
              title: t("settings.palette.custom"),
              onClick: () => picker.current?.click(),
              children: !custom && /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("svg", { viewBox: "0 0 16 16", stroke: "currentColor", strokeWidth: "1.5", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("path", { d: "M3 8h10M8 3v10" }) })
            }
          )
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
          "input",
          {
            ref: picker,
            type: "color",
            hidden: true,
            value: paletteColor(selected),
            readOnly: true,
            disabled: !enabled,
            "aria-label": t("settings.palette.custom")
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("button", { type: "button", className: "re-tray-close", "aria-label": t("settings.palette.close"), onClick: close, children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("svg", { viewBox: "0 0 16 16", stroke: "currentColor", strokeWidth: "1.5", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("path", { d: "m4 4 8 8m0-8-8 8" }) }) })
      ] })
    ] })
  ] });
}
var reportedCapabilities = /* @__PURE__ */ new Set();
function reportOnce(message, method) {
  if (reportedCapabilities.has(message)) return;
  reportedCapabilities.add(message);
  console[method](`${LOG_PREFIX} ${message}`);
}
function apply(ctx) {
  const slots = ctx.get("slots");
  const modelDirectories = ctx.get("modelDirectories");
  const connection = ctx.get("connection");
  const locale = ctx.get("locale");
  const capabilities = clientCapabilities({ slots, modelDirectories, locale, connection });
  if (!capabilities.seat || modelDirectories === void 0) {
    reportOnce(unsupportedMessage(capabilities), "error");
    return;
  }
  for (const note of capabilities.degraded) reportOnce(note, "info");
  const rpc = connection?.rpc;
  const adapt = makeAdaptationService(rpc);
  ctx.effect(() => ctx.locale.register(NS, { zh, en }), "reasoning-effort: dictionaries");
  ctx.effect(() => {
    const style = document.createElement("style");
    style.dataset.plugin = "@missher/dsh-reasoning-effort";
    style.textContent = CSS + SLIDER_CSS;
    document.head.appendChild(style);
    return () => style.remove();
  }, "reasoning-effort: styles");
  ctx.effect(() => {
    const syncStorage = (event) => {
      if (event.key === ENABLED_STORAGE_KEY) {
        enabledStore.set(event.newValue !== "false", false);
      } else if (event.key === PALETTE_STORAGE_KEY) {
        paletteStore.set(event.newValue, false);
      } else if (event.key === STYLE_STORAGE_KEY) {
        styleStore.set(event.newValue, false);
      }
    };
    window.addEventListener("storage", syncStorage);
    return () => window.removeEventListener("storage", syncStorage);
  }, "reasoning-effort: preference sync");
  registerModelSettings(ctx);
  ctx.slots.inject(
    SETTINGS_SLOT,
    () => ctx.slots.register(
      { name: SETTINGS_SLOT, id: "reasoning-effort-enabled", order: 15, locale: NS },
      (props) => /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "re-settings", children: /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "re-group", children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(ReasoningEffortSetting, { ...props }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(SliderStyleSetting, { ...props }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(PaletteSetting, { ...props })
      ] }) })
    )
  );
  ctx.slots.inject(SLOT, () => {
    let disposeModelSeat;
    const syncModelSeat = () => {
      if (!enabledStore.getSnapshot()) {
        disposeModelSeat?.();
        disposeModelSeat = void 0;
        return;
      }
      if (disposeModelSeat !== void 0) return;
      disposeModelSeat = ctx.slots.register(
        {
          name: SLOT,
          priority: -100,
          locale: NS,
          inject: (sessionId) => {
            const controller = modelDirectories.directoryFor(sessionId);
            return {
              sessionId,
              available: true,
              controller,
              directory: controller.store,
              load: () => controller.load().then(() => void 0, () => void 0),
              select: (selection) => controller.select(selection).then((result) => {
                requireAcceptedSelection(result);
                return true;
              }).catch(() => false),
              adapt,
              contextBudgetRpc: rpc,
              setTeamEnabled: typeof rpc?.call === "function" ? async (enabled) => {
                const result = await rpc.call("/api", "agentTeams/setEnabled", { args: { agentId: sessionId, enabled } });
                if (result?.ok !== true) throw new Error(result?.error?.message ?? "Invalid Host response");
              } : void 0,
              // Read at copy time: a language switch must change the next copy,
              // not require the seat to remount.
              agentTutorial: () => locale?.getLocale().active === "zh" ? agent_tutorial_zh_default : agent_tutorial_en_default
            };
          }
        },
        ModelSeat
      );
    };
    const unsubscribe = enabledStore.subscribe(syncModelSeat);
    syncModelSeat();
    return () => {
      unsubscribe();
      disposeModelSeat?.();
    };
  });
}

    return module.exports;
  },
});
