export async function callAPI(url: string, method = "GET", body: any = null) {
  try {
    const headers: Record<string, string> = { "Content-Type": "application/json" };
    const config: RequestInit = {
      method,
      headers,
    };
    
    if (body) {
      config.body = JSON.stringify(body);
    }
    
    const res = await fetch(url, config);
    const data = await res.json();
    return {
      url,
      method,
      status: res.status,
      ok: res.ok,
      data
    };
  } catch (err: any) {
    return {
      url,
      method,
      error: err.message || "Failed to make REST API endpoint call or parsing failed"
    };
  }
}
