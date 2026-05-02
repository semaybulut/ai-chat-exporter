async function exportConversation() {
  const title = document.title.replace(/\s*\|\s*ChatGPT\s*$/i, '').trim() || 'ChatGPT Conversation';

  window.scrollTo(0, 0);
  await new Promise(r => setTimeout(r, 600));
  let lastHeight = 0;
  while (true) {
    window.scrollTo(0, document.body.scrollHeight);
    await new Promise(r => setTimeout(r, 500));
    if (document.body.scrollHeight === lastHeight) break;
    lastHeight = document.body.scrollHeight;
  }
  window.scrollTo(0, 0);
  await new Promise(r => setTimeout(r, 300));

  const allMessages = [...document.querySelectorAll('[data-message-author-role]')];
  if (!allMessages.length) throw new Error('No messages found.');

  const messages = [];
  for (const el of allMessages) {
    const role = el.dataset.messageAuthorRole;
    if (role === 'user') {
      const text = el.querySelector('.whitespace-pre-wrap')?.innerText?.trim() || el.innerText?.trim();
      if (text) messages.push({ role: 'user', content: text });
    } else if (role === 'assistant') {
      const text = el.querySelector('.prose')?.innerText?.trim() ||
                   el.querySelector('p')?.closest('div')?.innerText?.trim() ||
                   el.innerText?.trim();
      if (text && !text.startsWith('Message')) messages.push({ role: 'assistant', content: text });
    }
  }

  if (!messages.length) throw new Error('No messages extracted.');
  return { markdown: buildMarkdown(title, messages), filename: toFilename(title) };
}

function toFilename(t) {
  return t.replace(/[^a-z0-9]/gi, '_').toLowerCase().slice(0, 80) + '.md';
}
