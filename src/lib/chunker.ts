export const chunkText = (text: string, size: number = 8000): string[] => {
  const chunks = [];
  for (let i = 0; i < text.length; i += size) {
    chunks.push(text.substring(i, i + size));
  }
  return chunks;
};

export const sendInChunks = async (text: string, appendFn: any, size: number = 8000) => {
  const chunks = chunkText(text, size);
  for (const [i, chunk] of chunks.entries()) {
    await appendFn({
      role: 'user',
      content: `(Parte ${i + 1}/${chunks.length})\n${chunk}`,
    });
  }
};
