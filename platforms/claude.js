async function exportConversation() {
  const conversationId = location.pathname.split('/').filter(Boolean).pop();
  if (!conversationId || conversationId === 'chat') {
    throw new Error('Open a conversation first.');
  }

  const orgsResp = await fetch('/api/organizations');
  if (!orgsResp.ok) throw new Error('Failed to fetch organization info.');
  const orgsData = await orgsResp.json();
  const orgs = Array.isArray(orgsData) ? orgsData : orgsData.organizations ?? [];
  const orgId = orgs[0]?.uuid;
  if (!orgId) throw new Error('Could not determine organization ID.');

  const resp = await fetch(`/api/organizations/${orgId}/chat_conversations/${conversationId}`);
  if (!resp.ok) throw new Error('Failed to fetch conversation.');
  const data = await resp.json();

  const title = data.name || 'Claude Conversation';
  const messages = (data.chat_messages ?? [])
    .filter(m => m.sender === 'human' || m.sender === 'assistant')
    .map(m => ({
      role: m.sender === 'human' ? 'user' : 'assistant',
      content: Array.isArray(m.content)
        ? m.content.filter(c => c.type === 'text').map(c => c.text).join('\n')
        : (m.text ?? ''),
    }))
    .filter(m => m.content.trim());

  if (!messages.length) throw new Error('No messages found.');

  return { markdown: buildMarkdown(title, messages), filename: toFilename(title) };
}
