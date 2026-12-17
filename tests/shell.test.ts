import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { AntigravityShell, AntigravityToolRow } from "../dist/index.js";

test("AntigravityShell built artifact renders dark obsidian chrome without product coupling", () => {
  assert.ok(fs.existsSync(new URL("../dist/style.css", import.meta.url)));
  assert.ok(fs.existsSync(new URL("../dist/index.d.ts", import.meta.url)));

  const html = renderToStaticMarkup(
    React.createElement(AntigravityShell, {
      sectionId: "demo",
      headingId: "demo-heading",
      chrome: {
        automations: "Automations",
        threads: "Threads",
        now: "now",
        settings: "Settings",
        updating: "Updating...",
      },
      threads: [{ id: "t1", title: "Inspect layout", active: true }],
      chatTitle: "Inspect layout",
      folderName: "workspace",
      panelOpen: true,
      sidebarCollapsed: false,
      onSidebarCollapsedChange: () => {},
      mobilePane: "chat",
      onMobilePaneChange: () => {},
      messagesRef: { current: null },
      messages: React.createElement(AntigravityToolRow, {
        summary: "Opened preview",
        done: true,
      }),
      composerState: "ready",
      composerContent: "Review this flow",
      onSend: () => {},
      atlasTabs: [{ id: "tab-1", brand: "Preview", title: "Flow", active: true }],
      atlasStageContent: React.createElement("div", null, "Live stage"),
    }),
  );

  assert.match(html, /agy-shell-window/);
  assert.match(html, /Antigravity conversation/);
  assert.match(html, /Gemini 3\.1 Pro/);
  assert.match(html, /Opened preview/);
  assert.doesNotMatch(html, /\/mcp-clients\//);
  assert.doesNotMatch(html, /Atlas/);
});
