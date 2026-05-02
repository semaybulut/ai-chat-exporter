# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Chrome extension (Manifest V3) that exports AI chat conversations as Markdown files. Supports Claude, ChatGPT, and Gemini. MIT licensed.

## Loading the extension

1. Open `chrome://extensions`
2. Enable **Developer mode**
3. Click **Load unpacked** → select this repo root

No build step. Edit files and click the reload icon in `chrome://extensions` to pick up changes.

## Architecture

**background.js** is the only script that runs as a service worker. On icon click it:
1. Detects the platform from `tab.url`
2. Injects `shared/markdown.js` + `shared/download.js` + `shared/toast.js` + the correct `platforms/*.js` into the active tab via `chrome.scripting.executeScript` (files array — all share one isolated-world context)
3. Injects a second `func` call that invokes `exportConversation()` → `downloadMarkdown()` → `showToast()`

**Shared modules** expose plain `function` declarations (not `const`/`let`) so they survive across the two `executeScript` calls in Chrome's isolated world:
- `shared/markdown.js` — `buildMarkdown(title, messages)` + `toFilename(title)`
- `shared/download.js` — `downloadMarkdown(markdown, filename)` (blob URL + anchor click)
- `shared/toast.js` — `showToast(message, type?)` (fixed-position DOM element, auto-dismisses)

**Platform modules** each export a single `async function exportConversation() → { markdown, filename }`:
- `platforms/claude.js` — fetches `/api/organizations` for org UUID, then `/api/organizations/{orgId}/chat_conversations/{id}`
- `platforms/chatgpt.js` — fetches `/backend-api/conversation/{id}`, traverses the message tree from `current_node` back to root
- `platforms/gemini.js` — DOM extraction via `conversation-turn` custom elements with selector fallbacks

## Key constraints

- No build toolchain, no npm — plain JS files loaded directly by Chrome.
- `permissions` in manifest.json: `activeTab` + `scripting` only (no `downloads` — download is triggered via blob URL in the content script context).
- `host_permissions` covers all four domains: `claude.ai`, `chatgpt.com`, `chat.openai.com`, `gemini.google.com`.
- Gemini selectors may need updating if Google changes the DOM. The extractor tries `conversation-turn`-based selectors first, then falls back to `[data-message-role]` / `[data-role]` attributes.
