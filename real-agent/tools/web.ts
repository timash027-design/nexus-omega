export async function webSearch(url: string) {
  try {
    const res = await fetch(url);
    const text = await res.text();

    return {
      url,
      length: text.length,
      preview: text.slice(0, 500)
    };
  } catch (err: any) {
    return {
      url,
      error: err.message || "Failed to make HTTP web crawl request"
    };
  }
}
