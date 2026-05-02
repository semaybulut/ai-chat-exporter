(async () => {
  try {
    const result = await exportConversation();
    downloadMarkdown(result.markdown, result.filename);
    showToast('✅ ' + result.filename);
  } catch (err) {
    console.error('[ACE page] exportConversation failed:', err.message, err.stack);
    showToast('❌ ' + err.message, 'error');
  }
})();
