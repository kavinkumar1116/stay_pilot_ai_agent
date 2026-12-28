export function chunkText(text: string, chunkSize = 800, overlap = 100): string[] {
  if (!text) return [];
  const chunks: string[] = [];
  let start = 0;
  while (start < text.length) {
    chunks.push(text.slice(start, start + chunkSize));
    start += Math.max(1, chunkSize - overlap);
  }
  return chunks;
}
