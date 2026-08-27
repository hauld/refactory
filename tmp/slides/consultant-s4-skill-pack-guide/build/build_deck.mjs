// Node-oriented editable pro deck builder.
// Run this after editing SLIDES, SOURCES, and layout functions.
// The init script installs a sibling node_modules/@oai/artifact-tool package link
// and package.json with type=module for shell-run eval builders. Run with the
// Node executable from Codex workspace dependencies or the platform-appropriate
// command emitted by the init script.
// Do not use pnpm exec from the repo root or any Node binary whose module
// lookup cannot resolve the builder's sibling node_modules/@oai/artifact-tool.

const fs = await import("node:fs/promises");
const path = await import("node:path");
const { Presentation, PresentationFile } = await import("@oai/artifact-tool");

const W = 1280;
const H = 720;

const DECK_ID = "consultant-s4-skill-pack-guide";
const OUT_DIR = "/Users/hau/Projects/sap/refactory/outputs/consultant-s4-skill-pack-guide";
const REF_DIR = "/Users/hau/Projects/sap/refactory/tmp/slides/consultant-s4-skill-pack-guide/pro-reference-images";
const SCRATCH_DIR = path.resolve(process.env.PPTX_SCRATCH_DIR || path.join("tmp", "slides", DECK_ID));
const PREVIEW_DIR = path.join(SCRATCH_DIR, "preview");
const VERIFICATION_DIR = path.join(SCRATCH_DIR, "verification");
const INSPECT_PATH = path.join(SCRATCH_DIR, "inspect.ndjson");
const MAX_RENDER_VERIFY_LOOPS = 3;

const INK = "#101828";
const GRAPHITE = "#344054";
const MUTED = "#667085";
const PAPER = "#F5F7FB";
const PAPER_96 = "#FFFFFFF2";
const WHITE = "#FFFFFF";
const ACCENT = "#6757E8";
const ACCENT_DARK = "#4F3FD1";
const GOLD = "#DC8A00";
const CORAL = "#D92D20";
const GREEN = "#16845B";
const NAVY = "#101828";
const TRANSPARENT = "#00000000";

const TITLE_FACE = "Poppins";
const BODY_FACE = "Lato";
const MONO_FACE = "Aptos Mono";

const FALLBACK_PLATE_DATA_URL =
  "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+/p9sAAAAASUVORK5CYII=";

const SOURCES = {
  pack: "Repo-local skill pack: skill-packs/s4-abap-migration-workbench",
  sample: "Sample case artifacts: sample-artifacts/SD-0142",
};

const STAGES = [
  ["1", "Open case", "migration-case-discovery", "Object, owner, usage, rationale"],
  ["2", "Understand code", "abap-code-intelligence", "Source, callers, SQL, ATC, traces"],
  ["3", "Separate intent", "business-intent-separation", "Rules to keep, mechanics to retire"],
  ["4", "Explore target", "s4-target-architecture", "Standard, APIs, BAdIs, side-by-side"],
  ["5", "Generate change", "abap-refactor-generation", "Complete change; optional spike"],
  ["6", "Validate", "abap-migration-validation", "ATC, tests, scenarios, traces"],
  ["7", "Release", "migration-release-evidence", "Release package; portfolio view"]
];

const SLIDES = [
  {
    kicker: "CONSULTANT GUIDE",
    title: "Using the S/4 ABAP Migration Skill Pack",
    subtitle: "A practical guide for steering business-safe custom-code modernization from ECC or R/3 to clean-core S/4HANA.",
    moment: "Preserve intent.\nGenerate the change.\nValidate the result.",
    notes: "Position the pack as one end-to-end request with risk-sized review.",
    sources: ["pack", "sample"],
    layout: "cover"
  },
  {
    kicker: "OPERATING MODEL",
    title: "One request runs the lightest safe migration path",
    subtitle: "Skills continue end to end and ask only when an answer could change business behavior, architecture, destructive scope, or release safety.",
    cards: [
      ["Skills", "Focused instructions choose the next useful action without forcing every stage or artifact."],
      ["Tools", "ADT CLI adapters supply source, where-used, ATC, SQL access, and trace evidence as normalized JSON."],
      ["Artifacts", "Every case keeps a small execution record; governed cases add decisions, work orders, and trace rows as needed."]
    ],
    notes: "Explain fast by default, governed by risk, and one grouped decision point when consultant input is needed.",
    sources: ["pack"],
    layout: "cards"
  },
  {
    kicker: "WORKFLOW",
    title: "Seven available skills, one risk-sized flow",
    subtitle: "The sequence remains consistent, but intent files, target slices, work orders, and trace matrices are created only when useful.",
    notes: "Walk left to right and distinguish always-run activities from conditional review depth.",
    sources: ["pack"],
    layout: "workflow"
  },
  {
    kicker: "CONSULTANT ROLE",
    title: "Where consultants add judgment",
    subtitle: "The consultant's job is to validate business meaning, challenge target fit, and sign off release evidence.",
    cards: [
      ["Confirm", "Validate process owner, business process, usage meaning, and selection rationale."],
      ["Approve", "Mark which rules must survive and which legacy mechanics should be retired."],
      ["Challenge", "Review standard coverage, released APIs, extension points, and configuration options."],
      ["Sign off", "Accept validation evidence, known gaps, risk notes, and rollback plan before release."]
    ],
    notes: "This slide is aimed at functional and solution consultants.",
    sources: ["pack"],
    layout: "responsibility"
  },
  {
    kicker: "TOOL LAYER",
    title: "ADT CLI becomes the evidence pipe",
    subtitle: "The skill pack assumes tools normalize SAP system facts into stable artifacts the workbench can display.",
    notes: "Discuss wrapping adt-cli rather than letting every skill parse raw command output.",
    sources: ["pack"],
    layout: "tools"
  },
  {
    kicker: "ARTIFACT GATES",
    title: "Keep five essentials; add depth only for risk",
    subtitle: "Every case keeps scope, relevant source, change manifest, validation result, and release package. Other artifacts are conditional.",
    notes: "Use this to prevent paperwork from becoming the operating model.",
    sources: ["pack"],
    layout: "artifacts"
  },
  {
    kicker: "EXAMPLE CASE",
    title: "SD-0142 shows the pattern",
    subtitle: "The sample case separates a real approval-routing rule, uses a target slice because the S/4 boundary is uncertain, and generates the complete change.",
    notes: "Use the sample artifacts to demonstrate the workbench right pane and canvas.",
    sources: ["sample"],
    layout: "case"
  },
  {
    kicker: "DESIGN REVIEW",
    title: "Separate intent before designing the S/4 target",
    subtitle: "The target should preserve approved business intent, not recreate the ECC implementation.",
    notes: "This is the main consultant decision point.",
    sources: ["sample"],
    layout: "intentTarget"
  },
  {
    kicker: "RELEASE READINESS",
    title: "Validation decides whether the case can ship",
    subtitle: "A release package is blocked until business rules are tested and unresolved gaps are explicit.",
    notes: "Point out the sample CFG-05 gap and why it blocks release.",
    sources: ["sample"],
    layout: "release"
  },
  {
    kicker: "GET STARTED",
    title: "How to use the pack in a migration workshop",
    subtitle: "Start with one case, let routing choose fast or governed, generate the complete change, and review only the material decisions with the business owner.",
    cards: [
      ["1. Seed the case", "Choose an object from ATC or custom-code inventory and run discovery."],
      ["2. Route by risk", "Keep understood changes fast; escalate critical, coupled, cross-stack, data, or weak-evidence cases."],
      ["3. Generate completely", "Produce code, configuration, tests, and deployment changes; use a target spike or work orders only when needed."],
      ["4. Validate and release", "Always keep observed results and a release package; add trace matrix, rollback, and DuckDB reporting for governed work."]
    ],
    notes: "Close with next practical steps for a pilot migration case.",
    sources: ["pack"],
    layout: "start"
  }
];

const inspectRecords = [];

async function pathExists(filePath) {
  try {
    await fs.access(filePath);
    return true;
  } catch {
    return false;
  }
}

async function readImageBlob(imagePath) {
  const bytes = await fs.readFile(imagePath);
  if (!bytes.byteLength) {
    throw new Error(`Image file is empty: ${imagePath}`);
  }
  return bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength);
}

async function normalizeImageConfig(config) {
  if (!config.path) {
    return config;
  }
  const { path: imagePath, ...rest } = config;
  return {
    ...rest,
    blob: await readImageBlob(imagePath),
  };
}

async function ensureDirs() {
  await fs.mkdir(OUT_DIR, { recursive: true });
  const obsoleteFinalArtifacts = [
    "preview",
    "verification",
    "inspect.ndjson",
    ["presentation", "proto.json"].join("_"),
    ["quality", "report.json"].join("_"),
  ];
  for (const obsolete of obsoleteFinalArtifacts) {
    await fs.rm(path.join(OUT_DIR, obsolete), { recursive: true, force: true });
  }
  await fs.mkdir(SCRATCH_DIR, { recursive: true });
  await fs.mkdir(PREVIEW_DIR, { recursive: true });
  await fs.mkdir(VERIFICATION_DIR, { recursive: true });
}

function lineConfig(fill = TRANSPARENT, width = 0) {
  return { style: "solid", fill, width };
}

function recordShape(slideNo, shape, role, shapeType, x, y, w, h) {
  if (!slideNo) return;
  inspectRecords.push({
    kind: "shape",
    slide: slideNo,
    id: shape?.id || `slide-${slideNo}-${role}-${inspectRecords.length + 1}`,
    role,
    shapeType,
    bbox: [x, y, w, h],
  });
}

function addShape(slide, geometry, x, y, w, h, fill = TRANSPARENT, line = TRANSPARENT, lineWidth = 0, meta = {}) {
  const shape = slide.shapes.add({
    geometry,
    position: { left: x, top: y, width: w, height: h },
    fill,
    line: lineConfig(line, lineWidth),
  });
  recordShape(meta.slideNo, shape, meta.role || geometry, geometry, x, y, w, h);
  return shape;
}

function normalizeText(text) {
  if (Array.isArray(text)) {
    return text.map((item) => String(item ?? "")).join("\n");
  }
  return String(text ?? "");
}

function textLineCount(text) {
  const value = normalizeText(text);
  if (!value.trim()) {
    return 0;
  }
  return Math.max(1, value.split(/\n/).length);
}

function requiredTextHeight(text, fontSize, lineHeight = 1.18, minHeight = 8) {
  const lines = textLineCount(text);
  if (lines === 0) {
    return minHeight;
  }
  return Math.max(minHeight, lines * fontSize * lineHeight);
}

function assertTextFits(text, boxHeight, fontSize, role = "text") {
  const required = requiredTextHeight(text, fontSize);
  const tolerance = Math.max(2, fontSize * 0.08);
  if (normalizeText(text).trim() && boxHeight + tolerance < required) {
    throw new Error(
      `${role} text box is too short: height=${boxHeight.toFixed(1)}, required>=${required.toFixed(1)}, ` +
        `lines=${textLineCount(text)}, fontSize=${fontSize}, text=${JSON.stringify(normalizeText(text).slice(0, 90))}`,
    );
  }
}

function wrapText(text, widthChars) {
  const words = normalizeText(text).split(/\s+/).filter(Boolean);
  const lines = [];
  let current = "";
  for (const word of words) {
    const next = current ? `${current} ${word}` : word;
    if (next.length > widthChars && current) {
      lines.push(current);
      current = word;
    } else {
      current = next;
    }
  }
  if (current) {
    lines.push(current);
  }
  return lines.join("\n");
}

function recordText(slideNo, shape, role, text, x, y, w, h) {
  const value = normalizeText(text);
  inspectRecords.push({
    kind: "textbox",
    slide: slideNo,
    id: shape?.id || `slide-${slideNo}-${role}-${inspectRecords.length + 1}`,
    role,
    text: value,
    textPreview: value.replace(/\n/g, " | ").slice(0, 180),
    textChars: value.length,
    textLines: textLineCount(value),
    bbox: [x, y, w, h],
  });
}

function recordImage(slideNo, image, role, imagePath, x, y, w, h) {
  inspectRecords.push({
    kind: "image",
    slide: slideNo,
    id: image?.id || `slide-${slideNo}-${role}-${inspectRecords.length + 1}`,
    role,
    path: imagePath,
    bbox: [x, y, w, h],
  });
}

function applyTextStyle(box, text, size, color, bold, face, align, valign, autoFit, listStyle) {
  box.text = text;
  box.text.fontSize = size;
  box.text.color = color;
  box.text.bold = Boolean(bold);
  box.text.alignment = align;
  box.text.verticalAlignment = valign;
  box.text.typeface = face;
  box.text.insets = { left: 0, right: 0, top: 0, bottom: 0 };
  if (autoFit) {
    box.text.autoFit = autoFit;
  }
  if (listStyle) {
    box.text.style = "list";
  }
}

function addText(
  slide,
  slideNo,
  text,
  x,
  y,
  w,
  h,
  {
    size = 22,
    color = INK,
    bold = false,
    face = BODY_FACE,
    align = "left",
    valign = "top",
    fill = TRANSPARENT,
    line = TRANSPARENT,
    lineWidth = 0,
    autoFit = null,
    listStyle = false,
    checkFit = true,
    role = "text",
  } = {},
) {
  if (!checkFit && textLineCount(text) > 1) {
    throw new Error("checkFit=false is only allowed for single-line headers, footers, and captions.");
  }
  if (checkFit) {
    assertTextFits(text, h, size, role);
  }
  const box = addShape(slide, "rect", x, y, w, h, fill, line, lineWidth);
  applyTextStyle(box, text, size, color, bold, face, align, valign, autoFit, listStyle);
  recordText(slideNo, box, role, text, x, y, w, h);
  return box;
}

async function addImage(slide, slideNo, config, position, role, sourcePath = null) {
  const image = slide.images.add(await normalizeImageConfig(config));
  image.position = position;
  recordImage(slideNo, image, role, sourcePath || config.path || config.uri || "inline-data-url", position.left, position.top, position.width, position.height);
  return image;
}

async function addPlate(slide, slideNo, opacityPanel = false) {
  slide.background.fill = PAPER;
  const platePath = path.join(REF_DIR, `slide-${String(slideNo).padStart(2, "0")}.png`);
  if (await pathExists(platePath)) {
    await addImage(
      slide,
      slideNo,
      { path: platePath, fit: "cover", alt: `Text-free art-direction plate for slide ${slideNo}` },
      { left: 0, top: 0, width: W, height: H },
      "art plate",
      platePath,
    );
  } else {
    await addImage(
      slide,
      slideNo,
      { dataUrl: FALLBACK_PLATE_DATA_URL, fit: "cover", alt: `Fallback blank art plate for slide ${slideNo}` },
      { left: 0, top: 0, width: W, height: H },
      "fallback art plate",
      "fallback-data-url",
    );
  }
  if (opacityPanel) {
    addShape(slide, "rect", 0, 0, W, H, "#FFFFFFB8", TRANSPARENT, 0, { slideNo, role: "plate readability overlay" });
  }
}

function addHeader(slide, slideNo, kicker, idx, total) {
  addText(slide, slideNo, String(kicker || "").toUpperCase(), 64, 34, 430, 24, {
    size: 13,
    color: ACCENT_DARK,
    bold: true,
    face: MONO_FACE,
    checkFit: false,
    role: "header",
  });
  addText(slide, slideNo, `${String(idx).padStart(2, "0")} / ${String(total).padStart(2, "0")}`, 1114, 34, 104, 24, {
    size: 13,
    color: ACCENT_DARK,
    bold: true,
    face: MONO_FACE,
    align: "right",
    checkFit: false,
    role: "header",
  });
  addShape(slide, "rect", 64, 64, 1152, 2, INK, TRANSPARENT, 0, { slideNo, role: "header rule" });
  addShape(slide, "ellipse", 57, 57, 16, 16, ACCENT, INK, 2, { slideNo, role: "header marker" });
}

function addTitleBlock(slide, slideNo, title, subtitle = null, x = 64, y = 86, w = 780, dark = false) {
  const titleColor = dark ? PAPER : INK;
  const bodyColor = dark ? PAPER : GRAPHITE;
  addText(slide, slideNo, title, x, y, w, 142, {
    size: 40,
    color: titleColor,
    bold: true,
    face: TITLE_FACE,
    role: "title",
  });
  if (subtitle) {
    addText(slide, slideNo, subtitle, x + 2, y + 148, Math.min(w, 720), 70, {
      size: 19,
      color: bodyColor,
      face: BODY_FACE,
      role: "subtitle",
    });
  }
}

function addIconBadge(slide, slideNo, x, y, accent = ACCENT, kind = "signal") {
  addShape(slide, "ellipse", x, y, 54, 54, PAPER_96, INK, 1.2, { slideNo, role: "icon badge" });
  if (kind === "flow") {
    addShape(slide, "ellipse", x + 13, y + 18, 10, 10, accent, INK, 1, { slideNo, role: "icon glyph" });
    addShape(slide, "ellipse", x + 31, y + 27, 10, 10, accent, INK, 1, { slideNo, role: "icon glyph" });
    addShape(slide, "rect", x + 22, y + 25, 19, 3, INK, TRANSPARENT, 0, { slideNo, role: "icon glyph" });
  } else if (kind === "layers") {
    addShape(slide, "roundRect", x + 13, y + 15, 26, 13, accent, INK, 1, { slideNo, role: "icon glyph" });
    addShape(slide, "roundRect", x + 18, y + 24, 26, 13, GOLD, INK, 1, { slideNo, role: "icon glyph" });
    addShape(slide, "roundRect", x + 23, y + 33, 20, 10, CORAL, INK, 1, { slideNo, role: "icon glyph" });
  } else {
    addShape(slide, "rect", x + 16, y + 29, 6, 12, accent, TRANSPARENT, 0, { slideNo, role: "icon glyph" });
    addShape(slide, "rect", x + 25, y + 21, 6, 20, accent, TRANSPARENT, 0, { slideNo, role: "icon glyph" });
    addShape(slide, "rect", x + 34, y + 14, 6, 27, accent, TRANSPARENT, 0, { slideNo, role: "icon glyph" });
  }
}

function addCard(slide, slideNo, x, y, w, h, label, body, { accent = ACCENT, fill = PAPER_96, line = INK, iconKind = "signal" } = {}) {
  if (h < 156) {
    throw new Error(`Card is too short for editable pro-deck copy: height=${h.toFixed(1)}, minimum=156.`);
  }
  addShape(slide, "roundRect", x, y, w, h, fill, line, 1.2, { slideNo, role: `card panel: ${label}` });
  addShape(slide, "rect", x, y, 8, h, accent, TRANSPARENT, 0, { slideNo, role: `card accent: ${label}` });
  addIconBadge(slide, slideNo, x + 22, y + 24, accent, iconKind);
  addText(slide, slideNo, label, x + 88, y + 22, w - 108, 28, {
    size: 15,
    color: ACCENT_DARK,
    bold: true,
    face: MONO_FACE,
    role: "card label",
  });
  const wrapped = wrapText(body, Math.max(28, Math.floor(w / 13)));
  const bodyY = y + 86;
  const bodyH = h - (bodyY - y) - 22;
  if (bodyH < 54) {
    throw new Error(`Card body area is too short: height=${bodyH.toFixed(1)}, cardHeight=${h.toFixed(1)}, label=${JSON.stringify(label)}.`);
  }
  addText(slide, slideNo, wrapped, x + 24, bodyY, w - 48, bodyH, {
    size: 17,
    color: INK,
    face: BODY_FACE,
    role: `card body: ${label}`,
  });
}

function addMetricCard(slide, slideNo, x, y, w, h, metric, label, note = null, accent = ACCENT) {
  if (h < 132) {
    throw new Error(`Metric card is too short for editable pro-deck copy: height=${h.toFixed(1)}, minimum=132.`);
  }
  addShape(slide, "roundRect", x, y, w, h, PAPER_96, INK, 1.2, { slideNo, role: `metric panel: ${label}` });
  addShape(slide, "rect", x, y, w, 7, accent, TRANSPARENT, 0, { slideNo, role: `metric accent: ${label}` });
  addText(slide, slideNo, metric, x + 22, y + 24, w - 44, 54, {
    size: 34,
    color: INK,
    bold: true,
    face: TITLE_FACE,
    role: "metric value",
  });
  addText(slide, slideNo, label, x + 24, y + 82, w - 48, 38, {
    size: 16,
    color: GRAPHITE,
    face: BODY_FACE,
    role: "metric label",
  });
  if (note) {
    addText(slide, slideNo, note, x + 24, y + h - 42, w - 48, 22, {
      size: 10,
      color: MUTED,
      face: BODY_FACE,
      role: "metric note",
    });
  }
}

function addNotes(slide, body, sourceKeys) {
  const sourceLines = (sourceKeys || []).map((key) => `- ${SOURCES[key] || key}`).join("\n");
  slide.speakerNotes.setText(`${body || ""}\n\n[Sources]\n${sourceLines}`);
}

function addReferenceCaption(slide, slideNo) {
  addText(slide, slideNo, "S/4 ABAP migration workbench guide", 64, 674, 360, 22, {
    size: 10,
    color: MUTED,
    face: BODY_FACE,
    checkFit: false,
    role: "caption",
  });
}

async function slideCover(presentation) {
  const slideNo = 1;
  const data = SLIDES[0];
  const slide = presentation.slides.add();
  await addPlate(slide, slideNo);
  addShape(slide, "rect", 0, 0, W, H, "#FFFFFFCC", TRANSPARENT, 0, { slideNo, role: "cover contrast overlay" });
  addShape(slide, "rect", 64, 86, 7, 455, ACCENT, TRANSPARENT, 0, { slideNo, role: "cover accent rule" });
  addText(slide, slideNo, data.kicker, 86, 88, 520, 26, {
    size: 13,
    color: ACCENT_DARK,
    bold: true,
    face: MONO_FACE,
    role: "kicker",
  });
  addText(slide, slideNo, data.title, 82, 130, 785, 184, {
    size: 48,
    color: INK,
    bold: true,
    face: TITLE_FACE,
    role: "cover title",
  });
  addText(slide, slideNo, data.subtitle, 86, 326, 610, 86, {
    size: 20,
    color: GRAPHITE,
    face: BODY_FACE,
    role: "cover subtitle",
  });
  addShape(slide, "roundRect", 86, 444, 390, 118, PAPER_96, INK, 1.2, { slideNo, role: "cover moment panel" });
  addText(slide, slideNo, data.moment || "Replace with core idea", 112, 458, 336, 88, {
    size: 21,
    color: INK,
    bold: true,
    face: TITLE_FACE,
    role: "cover moment",
  });
  addReferenceCaption(slide, slideNo);
  addNotes(slide, data.notes, data.sources);
}

async function slideCards(presentation, idx) {
  const data = SLIDES[idx - 1];
  const slide = presentation.slides.add();
  await addPlate(slide, idx);
  addShape(slide, "rect", 0, 0, W, H, "#FFFFFFB8", TRANSPARENT, 0, { slideNo: idx, role: "content contrast overlay" });
  addHeader(slide, idx, data.kicker, idx, SLIDES.length);
  addTitleBlock(slide, idx, data.title, data.subtitle, 64, 86, 760);
  const cards = data.cards?.length
    ? data.cards
    : [
        ["Replace", "Add a specific, sourced point for this slide."],
        ["Author", "Use native PowerPoint chart objects for charts; use deterministic geometry for cards and callouts."],
        ["Verify", "Render previews, inspect them at readable size, and fix actionable layout issues within 3 total render loops."],
      ];
  const cols = Math.min(3, cards.length);
  const cardW = (1114 - (cols - 1) * 24) / cols;
  const iconKinds = ["signal", "flow", "layers"];
  for (let cardIdx = 0; cardIdx < cols; cardIdx += 1) {
    const [label, body] = cards[cardIdx];
    const x = 84 + cardIdx * (cardW + 24);
    addCard(slide, idx, x, 392, cardW, 216, label, body, { iconKind: iconKinds[cardIdx % iconKinds.length] });
  }
  addReferenceCaption(slide, idx);
  addNotes(slide, data.notes, data.sources);
}

async function slideMetrics(presentation, idx) {
  const data = SLIDES[idx - 1];
  const slide = presentation.slides.add();
  await addPlate(slide, idx);
  addShape(slide, "rect", 0, 0, W, H, "#FFFFFFBD", TRANSPARENT, 0, { slideNo: idx, role: "metrics contrast overlay" });
  addHeader(slide, idx, data.kicker, idx, SLIDES.length);
  addTitleBlock(slide, idx, data.title, data.subtitle, 64, 86, 700);
  const metrics = data.metrics || [
    ["00", "Replace metric", "Source"],
    ["00", "Replace metric", "Source"],
    ["00", "Replace metric", "Source"],
  ];
  const accents = [ACCENT, GOLD, CORAL];
  for (let metricIdx = 0; metricIdx < Math.min(3, metrics.length); metricIdx += 1) {
    const [metric, label, note] = metrics[metricIdx];
    addMetricCard(slide, idx, 92 + metricIdx * 370, 404, 330, 174, metric, label, note, accents[metricIdx % accents.length]);
  }
  addReferenceCaption(slide, idx);
  addNotes(slide, data.notes, data.sources);
}

function addStagePill(slide, slideNo, x, y, w, h, stage, accent) {
  const [num, label, skill, artifact] = stage;
  addShape(slide, "roundRect", x, y, w, h, WHITE, "#D0D5DD", 1.2, { slideNo, role: `stage ${num}` });
  addShape(slide, "ellipse", x + 12, y + 12, 30, 30, accent, TRANSPARENT, 0, { slideNo, role: `stage number ${num}` });
  addText(slide, slideNo, num, x + 12, y + 18, 30, 16, {
    size: 12,
    color: WHITE,
    bold: true,
    face: MONO_FACE,
    align: "center",
    checkFit: false,
    role: `stage number text ${num}`,
  });
  addText(slide, slideNo, label, x + 52, y + 10, w - 64, 24, {
    size: 14,
    color: INK,
    bold: true,
    face: BODY_FACE,
    role: `stage label ${num}`,
  });
  addText(slide, slideNo, skill, x + 52, y + 38, w - 64, 22, {
    size: 10,
    color: ACCENT_DARK,
    bold: true,
    face: MONO_FACE,
    role: `stage skill ${num}`,
  });
  addText(slide, slideNo, artifact, x + 18, y + 68, w - 34, 36, {
    size: 11,
    color: MUTED,
    face: BODY_FACE,
    role: `stage artifact ${num}`,
  });
}

async function slideWorkflow(presentation, idx) {
  const data = SLIDES[idx - 1];
  const slide = presentation.slides.add();
  await addPlate(slide, idx);
  addShape(slide, "rect", 0, 0, W, H, "#FFFFFFD8", TRANSPARENT, 0, { slideNo: idx, role: "workflow contrast overlay" });
  addHeader(slide, idx, data.kicker, idx, SLIDES.length);
  addTitleBlock(slide, idx, data.title, data.subtitle, 64, 86, 790);
  const accents = [ACCENT, ACCENT, GOLD, ACCENT, ACCENT, GREEN, GREEN];
  STAGES.forEach((stage, i) => {
    const row = i < 4 ? 0 : 1;
    const col = row === 0 ? i : i - 4;
    const x = 64 + col * 296;
    const y = row === 0 ? 304 : 458;
    const w = row === 0 ? 260 : 352;
    addStagePill(slide, idx, x, y, w, 122, stage, accents[i]);
    if (i < 6) {
      const ax = i === 3 ? 1150 : x + w + 10;
      const ay = i === 3 ? 430 : y + 54;
      addText(slide, idx, ">", ax, ay, 24, 24, {
        size: 18,
        color: MUTED,
        bold: true,
        face: MONO_FACE,
        align: "center",
        checkFit: false,
        role: "stage connector",
      });
    }
  });
  addReferenceCaption(slide, idx);
  addNotes(slide, data.notes, data.sources);
}

async function slideResponsibility(presentation, idx) {
  const data = SLIDES[idx - 1];
  const slide = presentation.slides.add();
  await addPlate(slide, idx);
  addShape(slide, "rect", 0, 0, W, H, "#FFFFFFD8", TRANSPARENT, 0, { slideNo: idx, role: "responsibility overlay" });
  addHeader(slide, idx, data.kicker, idx, SLIDES.length);
  addTitleBlock(slide, idx, data.title, data.subtitle, 64, 86, 780);
  const cards = data.cards;
  cards.forEach(([label, body], i) => {
    const x = 64 + i * 292;
    addCard(slide, idx, x, 356, 260, 206, label, body, {
      accent: [ACCENT, GREEN, GOLD, CORAL][i],
      iconKind: ["signal", "flow", "layers", "signal"][i],
    });
  });
  addShape(slide, "roundRect", 900, 116, 288, 140, NAVY, TRANSPARENT, 0, { slideNo: idx, role: "consultant callout" });
  addText(slide, idx, "Consultant gate", 926, 138, 230, 24, {
    size: 13,
    color: "#D9D4FF",
    bold: true,
    face: MONO_FACE,
    role: "callout label",
  });
  addText(slide, idx, "If the business meaning is uncertain, the case should pause before target design.", 926, 174, 226, 54, {
    size: 16,
    color: WHITE,
    face: BODY_FACE,
    role: "callout body",
  });
  addReferenceCaption(slide, idx);
  addNotes(slide, data.notes, data.sources);
}

async function slideTools(presentation, idx) {
  const data = SLIDES[idx - 1];
  const slide = presentation.slides.add();
  await addPlate(slide, idx);
  addShape(slide, "rect", 0, 0, W, H, "#FFFFFFD8", TRANSPARENT, 0, { slideNo: idx, role: "tool overlay" });
  addHeader(slide, idx, data.kicker, idx, SLIDES.length);
  addTitleBlock(slide, idx, data.title, data.subtitle, 64, 86, 780);
  const cols = [
    ["SAP systems", ["ECC_DEV", "S4_SANDBOX", "ST12 / SAT", "ATC"]],
    ["ADT CLI adapters", ["adt.source.get", "adt.whereUsed.search", "adt.atc.run", "abap.sql.scan"]],
    ["Workbench artifacts", ["source.abap", "dependency-graph.json", "findings.json", "runtime-profile.json"]]
  ];
  cols.forEach(([title, rows], i) => {
    const x = 90 + i * 372;
    addShape(slide, "roundRect", x, 332, 310, 230, WHITE, "#D0D5DD", 1.2, { slideNo: idx, role: `tool column ${title}` });
    addText(slide, idx, title, x + 22, 356, 260, 28, {
      size: 17,
      color: i === 1 ? ACCENT_DARK : INK,
      bold: true,
      face: BODY_FACE,
      role: `tool title ${title}`,
    });
    rows.forEach((row, r) => {
      addShape(slide, "roundRect", x + 22, 404 + r * 34, 248, 24, i === 1 ? "#F3F1FF" : "#F8F9FC", "#EAECF0", 1, { slideNo: idx, role: "tool row" });
      addText(slide, idx, row, x + 34, 409 + r * 34, 220, 14, {
        size: 10,
        color: i === 1 ? ACCENT_DARK : GRAPHITE,
        bold: i === 1,
        face: MONO_FACE,
        checkFit: false,
        role: `tool row text ${row}`,
      });
    });
    if (i < 2) {
      addText(slide, idx, ">", x + 320, 430, 32, 32, {
        size: 24,
        color: ACCENT_DARK,
        bold: true,
        face: MONO_FACE,
        align: "center",
        checkFit: false,
        role: "tool connector",
      });
    }
  });
  addReferenceCaption(slide, idx);
  addNotes(slide, data.notes, data.sources);
}

async function slideArtifacts(presentation, idx) {
  const data = SLIDES[idx - 1];
  const slide = presentation.slides.add();
  await addPlate(slide, idx);
  addShape(slide, "rect", 0, 0, W, H, "#FFFFFFDC", TRANSPARENT, 0, { slideNo: idx, role: "artifact overlay" });
  addHeader(slide, idx, data.kicker, idx, SLIDES.length);
  addTitleBlock(slide, idx, data.title, data.subtitle, 64, 86, 820);
  const folders = ["01-case", "02-source", "[03-intent]", "[04-target]", "05-change", "06-validation", "07-release"];
  const gates = ["scope + mode", "relevant baseline", "when non-obvious", "when uncertain", "change manifest", "observed results", "package + portfolio"];
  folders.forEach((folder, i) => {
    const x = 64 + i * 164;
    addShape(slide, "roundRect", x, 336, 142, 144, WHITE, "#D0D5DD", 1.1, { slideNo: idx, role: `artifact folder ${folder}` });
    addShape(slide, "rect", x, 336, 142, 10, i < 2 ? ACCENT : i < 5 ? GOLD : GREEN, TRANSPARENT, 0, { slideNo: idx, role: "folder accent" });
    addText(slide, idx, folder, x + 12, 358, 118, 18, {
      size: 10,
      color: ACCENT_DARK,
      bold: true,
      face: MONO_FACE,
      role: `folder ${folder}`,
    });
    addText(slide, idx, gates[i], x + 12, 394, 118, 42, {
      size: 14,
      color: INK,
      bold: true,
      face: BODY_FACE,
      role: `gate ${gates[i]}`,
    });
    addText(slide, idx, [2, 3].includes(i) ? "Conditional artifact" : "Minimum case record", x + 12, 444, 116, 24, {
      size: 9,
      color: MUTED,
      face: BODY_FACE,
      role: "gate note",
    });
  });
  addText(slide, idx, "Minimum trace: intent or invariant → change → validation → release.", 226, 536, 820, 30, {
    size: 21,
    color: INK,
    bold: true,
    face: TITLE_FACE,
    align: "center",
    role: "artifact rule",
  });
  addReferenceCaption(slide, idx);
  addNotes(slide, data.notes, data.sources);
}

async function slideCase(presentation, idx) {
  const data = SLIDES[idx - 1];
  const slide = presentation.slides.add();
  await addPlate(slide, idx);
  addShape(slide, "rect", 0, 0, W, H, "#FFFFFFD8", TRANSPARENT, 0, { slideNo: idx, role: "case overlay" });
  addHeader(slide, idx, data.kicker, idx, SLIDES.length);
  addTitleBlock(slide, idx, data.title, data.subtitle, 64, 86, 760);
  addMetricCard(slide, idx, 84, 344, 250, 150, "18.7k", "monthly executions", "runtime-profile.json", ACCENT);
  addMetricCard(slide, idx, 360, 344, 250, 150, "12", "ATC findings", "4 priority 1", CORAL);
  addMetricCard(slide, idx, 636, 344, 250, 150, "68%", "standard coverage", "S/4 Credit Mgmt", GREEN);
  addShape(slide, "roundRect", 914, 312, 278, 214, NAVY, TRANSPARENT, 0, { slideNo: idx, role: "case decision panel" });
  addText(slide, idx, "Consultant decision", 940, 340, 220, 20, {
    size: 12,
    color: "#D9D4FF",
    bold: true,
    face: MONO_FACE,
    role: "case decision label",
  });
  addText(slide, idx, "Keep the 250k approval-routing rule. Retire direct KNKK access and custom exposure math.", 940, 382, 218, 78, {
    size: 17,
    color: WHITE,
    face: BODY_FACE,
    role: "case decision body",
  });
  addText(slide, idx, "Sample folder: sample-artifacts/SD-0142", 940, 482, 218, 18, {
    size: 9,
    color: "#D0D5DD",
    face: MONO_FACE,
    checkFit: false,
    role: "case folder",
  });
  addReferenceCaption(slide, idx);
  addNotes(slide, data.notes, data.sources);
}

async function slideIntentTarget(presentation, idx) {
  const data = SLIDES[idx - 1];
  const slide = presentation.slides.add();
  await addPlate(slide, idx);
  addShape(slide, "rect", 0, 0, W, H, "#FFFFFFD8", TRANSPARENT, 0, { slideNo: idx, role: "intent overlay" });
  addHeader(slide, idx, data.kicker, idx, SLIDES.length);
  addTitleBlock(slide, idx, data.title, data.subtitle, 64, 86, 820);
  const panels = [
    ["ECC evidence", ["Direct KNKK read", "Custom exposure calculation", "SD_ORDER_CREDIT_CHECK", "250k approval threshold"], CORAL],
    ["Approved intent", ["High-value approval routing", "Credit block remains standard-owned", "Sales org mapping needs confirmation"], GOLD],
    ["S/4 target", ["S/4 Credit Management", "Released before-save BAdI", "Thin rule class", "Maintainable routing config"], GREEN]
  ];
  panels.forEach(([title, rows, color], i) => {
    const x = 76 + i * 382;
    addShape(slide, "roundRect", x, 320, 330, 236, WHITE, "#D0D5DD", 1.2, { slideNo: idx, role: `intent panel ${title}` });
    addShape(slide, "rect", x, 320, 330, 9, color, TRANSPARENT, 0, { slideNo: idx, role: "intent accent" });
    addText(slide, idx, title, x + 22, 350, 280, 26, {
      size: 17,
      color,
      bold: true,
      face: BODY_FACE,
      role: `intent title ${title}`,
    });
    rows.forEach((row, r) => addText(slide, idx, row, x + 28, 398 + r * 34, 260, 20, {
      size: 13,
      color: INK,
      face: BODY_FACE,
      role: `intent row ${row}`,
    }));
    if (i < 2) {
      addText(slide, idx, ">", x + 342, 424, 28, 28, {
        size: 22,
        color: ACCENT_DARK,
        bold: true,
        face: MONO_FACE,
        align: "center",
        checkFit: false,
        role: "intent connector",
      });
    }
  });
  addReferenceCaption(slide, idx);
  addNotes(slide, data.notes, data.sources);
}

async function slideRelease(presentation, idx) {
  const data = SLIDES[idx - 1];
  const slide = presentation.slides.add();
  await addPlate(slide, idx);
  addShape(slide, "rect", 0, 0, W, H, "#FFFFFFD8", TRANSPARENT, 0, { slideNo: idx, role: "release overlay" });
  addHeader(slide, idx, data.kicker, idx, SLIDES.length);
  addTitleBlock(slide, idx, data.title, data.subtitle, 64, 86, 830);
  const rows = [
    ["BR-01", "Order 100k, healthy credit", "PASS"],
    ["BR-02", "Order 300k, healthy credit", "PASS"],
    ["BR-03", "Order 50k, credit blocked", "PASS"],
    ["CFG-05", "Sales org 2000 routes to Group B", "FAIL"],
    ["ATC", "Target readiness checks", "0 P1"]
  ];
  addShape(slide, "roundRect", 82, 314, 720, 258, WHITE, "#D0D5DD", 1.2, { slideNo: idx, role: "validation table panel" });
  addText(slide, idx, "Observed validation results", 110, 338, 280, 24, {
    size: 17,
    color: INK,
    bold: true,
    face: BODY_FACE,
    role: "validation table title",
  });
  rows.forEach((row, r) => {
    const y = 382 + r * 34;
    addShape(slide, "rect", 110, y - 5, 648, 28, r % 2 ? "#FFFFFF" : "#F8F9FC", TRANSPARENT, 0, { slideNo: idx, role: "validation row" });
    addText(slide, idx, row[0], 122, y, 70, 15, { size: 10, color: MUTED, bold: true, face: MONO_FACE, checkFit: false, role: "scenario id" });
    addText(slide, idx, row[1], 204, y, 380, 15, { size: 11, color: INK, face: BODY_FACE, checkFit: false, role: "scenario name" });
    addText(slide, idx, row[2], 650, y, 70, 15, { size: 11, color: row[2] === "FAIL" ? CORAL : GREEN, bold: true, face: MONO_FACE, checkFit: false, role: "scenario result" });
  });
  addShape(slide, "roundRect", 846, 316, 306, 254, rowColor("#FFF7F6"), CORAL, 1.4, { slideNo: idx, role: "release blocker panel" });
  addText(slide, idx, "Release blocker", 878, 348, 220, 24, {
    size: 16,
    color: CORAL,
    bold: true,
    face: BODY_FACE,
    role: "release blocker title",
  });
  addText(slide, idx, "CFG-05 must be resolved before transport. The release package stays blocked until Credit Control confirms or corrects sales org 2000 mapping.", 878, 388, 232, 96, {
    size: 15,
    color: INK,
    face: BODY_FACE,
    role: "release blocker body",
  });
  addText(slide, idx, "Always: results + release package. Add risk and rollback for governed work.", 878, 500, 232, 40, {
    size: 10,
    color: MUTED,
    face: MONO_FACE,
    role: "release required files",
  });
  addReferenceCaption(slide, idx);
  addNotes(slide, data.notes, data.sources);
}

function rowColor(value) {
  return value;
}

async function slideStart(presentation, idx) {
  const data = SLIDES[idx - 1];
  const slide = presentation.slides.add();
  await addPlate(slide, idx);
  addShape(slide, "rect", 0, 0, W, H, "#FFFFFFD8", TRANSPARENT, 0, { slideNo: idx, role: "start overlay" });
  addHeader(slide, idx, data.kicker, idx, SLIDES.length);
  addTitleBlock(slide, idx, data.title, data.subtitle, 64, 86, 840);
  data.cards.forEach(([label, body], i) => {
    const x = 92 + (i % 2) * 548;
    const y = 314 + Math.floor(i / 2) * 154;
    addShape(slide, "roundRect", x, y, 500, 116, WHITE, "#D0D5DD", 1.2, { slideNo: idx, role: `start card ${label}` });
    addShape(slide, "ellipse", x + 22, y + 28, 50, 50, [ACCENT, ACCENT, GOLD, GREEN][i], TRANSPARENT, 0, { slideNo: idx, role: "start number circle" });
    addText(slide, idx, String(i + 1), x + 22, y + 40, 50, 24, {
      size: 18,
      color: WHITE,
      bold: true,
      face: MONO_FACE,
      align: "center",
      checkFit: false,
      role: "start number",
    });
    addText(slide, idx, label.replace(/^\d+\.\s*/, ""), x + 92, y + 22, 360, 24, {
      size: 17,
      color: INK,
      bold: true,
      face: BODY_FACE,
      role: "start label",
    });
    addText(slide, idx, body, x + 92, y + 58, 360, 36, {
      size: 12,
      color: MUTED,
      face: BODY_FACE,
      role: "start body",
    });
  });
  addReferenceCaption(slide, idx);
  addNotes(slide, data.notes, data.sources);
}

async function createDeck() {
  await ensureDirs();
  if (!SLIDES.length) {
    throw new Error("SLIDES must contain at least one slide.");
  }
  const presentation = Presentation.create({ slideSize: { width: W, height: H } });
  await slideCover(presentation);
  for (let idx = 2; idx <= SLIDES.length; idx += 1) {
    const data = SLIDES[idx - 1];
    if (data.layout === "workflow") {
      await slideWorkflow(presentation, idx);
    } else if (data.layout === "responsibility") {
      await slideResponsibility(presentation, idx);
    } else if (data.layout === "tools") {
      await slideTools(presentation, idx);
    } else if (data.layout === "artifacts") {
      await slideArtifacts(presentation, idx);
    } else if (data.layout === "case") {
      await slideCase(presentation, idx);
    } else if (data.layout === "intentTarget") {
      await slideIntentTarget(presentation, idx);
    } else if (data.layout === "release") {
      await slideRelease(presentation, idx);
    } else if (data.layout === "start") {
      await slideStart(presentation, idx);
    } else if (data.metrics) {
      await slideMetrics(presentation, idx);
    } else {
      await slideCards(presentation, idx);
    }
  }
  return presentation;
}

async function saveBlobToFile(blob, filePath) {
  const bytes = new Uint8Array(await blob.arrayBuffer());
  await fs.writeFile(filePath, bytes);
}

async function writeInspectArtifact(presentation) {
  inspectRecords.unshift({
    kind: "deck",
    id: DECK_ID,
    slideCount: presentation.slides.count,
    slideSize: { width: W, height: H },
  });
  presentation.slides.items.forEach((slide, index) => {
    inspectRecords.splice(index + 1, 0, {
      kind: "slide",
      slide: index + 1,
      id: slide?.id || `slide-${index + 1}`,
    });
  });
  const lines = inspectRecords.map((record) => JSON.stringify(record)).join("\n") + "\n";
  await fs.writeFile(INSPECT_PATH, lines, "utf8");
}

async function currentRenderLoopCount() {
  const logPath = path.join(VERIFICATION_DIR, "render_verify_loops.ndjson");
  if (!(await pathExists(logPath))) return 0;
  const previous = await fs.readFile(logPath, "utf8");
  return previous.split(/\r?\n/).filter((line) => line.trim()).length;
}

async function nextRenderLoopNumber() {
  return (await currentRenderLoopCount()) + 1;
}

async function appendRenderVerifyLoop(presentation, previewPaths, pptxPath) {
  const logPath = path.join(VERIFICATION_DIR, "render_verify_loops.ndjson");
  const priorCount = await currentRenderLoopCount();
  const record = {
    kind: "render_verify_loop",
    deckId: DECK_ID,
    loop: priorCount + 1,
    maxLoops: MAX_RENDER_VERIFY_LOOPS,
    capReached: priorCount + 1 >= MAX_RENDER_VERIFY_LOOPS,
    timestamp: new Date().toISOString(),
    slideCount: presentation.slides.count,
    previewCount: previewPaths.length,
    previewDir: PREVIEW_DIR,
    inspectPath: INSPECT_PATH,
    pptxPath,
  };
  await fs.appendFile(logPath, JSON.stringify(record) + "\n", "utf8");
  return record;
}

async function verifyAndExport(presentation) {
  await ensureDirs();
  const nextLoop = await nextRenderLoopNumber();
  if (nextLoop > MAX_RENDER_VERIFY_LOOPS) {
    throw new Error(
      `Render/verify/fix loop cap reached: ${MAX_RENDER_VERIFY_LOOPS} total renders are allowed. ` +
        "Do not rerender; note any remaining visual issues in the final response.",
    );
  }
  await writeInspectArtifact(presentation);
  const previewPaths = [];
  for (let idx = 0; idx < presentation.slides.items.length; idx += 1) {
    const slide = presentation.slides.items[idx];
    const preview = await presentation.export({ slide, format: "png", scale: 1 });
    const previewPath = path.join(PREVIEW_DIR, `slide-${String(idx + 1).padStart(2, "0")}.png`);
    await saveBlobToFile(preview, previewPath);
    previewPaths.push(previewPath);
  }
  const pptxBlob = await PresentationFile.exportPptx(presentation);
  const pptxPath = path.join(OUT_DIR, "output.pptx");
  await pptxBlob.save(pptxPath);
  const loopRecord = await appendRenderVerifyLoop(presentation, previewPaths, pptxPath);
  return { pptxPath, loopRecord };
}

const presentation = await createDeck();
const result = await verifyAndExport(presentation);
console.log(result.pptxPath);
