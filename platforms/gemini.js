async function exportConversation() {
  const titleEl = document.querySelector('.conversation-title, [class*="conversation-title"]');
  const title = titleEl?.innerText?.trim() || 'Gemini Conversation';

  const userEls = [...document.querySelectorAll('user-query')];
  const modelEls = [...document.querySelectorAll('model-response')];

  if (!userEls.length) throw new Error('No messages found. Make sure a conversation is open.');

  const messages = [];
  const len = Math.max(userEls.length, modelEls.length);

  for (let i = 0; i < len; i++) {
    if (userEls[i]) {
      const text =
        userEls[i].querySelector('p.query-text-line')?.innerText?.trim() ||
        userEls[i].innerText?.trim();
      if (text) messages.push({ role: 'user', content: text });
    }
    if (modelEls[i]) {
      const text =
        modelEls[i].querySelector('.response-content')?.innerText?.trim() ||
        modelEls[i].innerText?.trim();
      if (text) messages.push({ role: 'assistant', content: text });
    }
  }

  if (!messages.length) throw new Error('No messages found.');

  return { markdown: buildMarkdown(title, messages), filename: toFilename(title) };
}
