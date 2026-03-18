export async function onRequest(context) {
  const req = context.request;
  const url = new URL(req.url);
  
  // pega o caminho depois de /api/ e manda pro xAI
  const xaiUrl = 'https://api.x.ai/v1' + url.pathname.replace('/api', '');

  const res = await fetch(xaiUrl, {
    method: req.method,
    headers: {
      'Content-Type': 'application/json',
      'Authorization': req.headers.get('Authorization'),
    },
    body: req.method !== 'GET' ? req.body : undefined,
  });

  const data = await res.json();

  return new Response(JSON.stringify(data), {
    status: res.status,
    headers: {
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Headers': '*',
    }
  });
}
