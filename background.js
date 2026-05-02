// NOTE: these console.log calls appear in the SERVICE WORKER console, not the page console.
// To see them: chrome://extensions → find this extension → click "service worker" link.

chrome.action.onClicked.addListener(async (tab) => {
  console.log('[ACE] Icon clicked — url:', tab.url, '| tabId:', tab.id);

  const platform = detectPlatform(tab.url);
  console.log('[ACE] Detected platform:', platform);

  if (!platform) {
    console.warn('[ACE] Unrecognised URL — not injecting.');
    return;
  }

  // All files are injected in a single call so they share one execution context.
  // shared/run.js is last — it calls exportConversation / downloadMarkdown / showToast
  // which are defined by the files injected before it.
  const files = [
    'shared/markdown.js',
    'shared/download.js',
    'shared/toast.js',
    `platforms/${platform}.js`,
    'shared/run.js',
  ];
  console.log('[ACE] Injecting files:', files);

  try {
    const result = await chrome.scripting.executeScript({ target: { tabId: tab.id }, files });
    console.log('[ACE] Injection OK:', result);
  } catch (err) {
    console.error('[ACE] Injection FAILED:', err.message, err);
  }
});

function detectPlatform(url) {
  if (!url) return null;
  if (url.includes('claude.ai')) return 'claude';
  if (url.includes('chatgpt.com') || url.includes('chat.openai.com')) return 'chatgpt';
  if (url.includes('gemini.google.com')) return 'gemini';
  return null;
}
