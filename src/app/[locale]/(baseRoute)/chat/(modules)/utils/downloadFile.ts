export async function downloadFile(url: string, filename: string) {
  const res = await fetch(url, { credentials: 'include' }); // include cookies if needed
  if (!res.ok) throw new Error('Download failed');

  const blob = await res.blob();
  const blobUrl = URL.createObjectURL(blob);

  const a = document.createElement('a');
  a.href = blobUrl;
  a.download = filename;
  a.click();

  URL.revokeObjectURL(blobUrl);
}
