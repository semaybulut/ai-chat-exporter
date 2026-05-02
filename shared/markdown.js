function buildMarkdown(title, messages) {
  const lines = [`# ${title}`, ''];

  for (const { role, content } of messages) {
    lines.push(role === 'user' ? '**You**' : '**Assistant**', '', content.trim(), '', '---', '');
  }

  return lines.join('\n');
}

function toFilename(title) {
  return (
    title
      .replace(/[^a-z0-9]+/gi, '_')
      .replace(/^_+|_+$/g, '')
      .toLowerCase()
      .slice(0, 60) + '.md'
  );
}
