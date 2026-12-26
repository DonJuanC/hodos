export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.hostname === 'www.hodos.cc') {
      url.hostname = 'hodos.cc';
      return Response.redirect(url.toString(), 301);
    }
    if (url.pathname === '/api/geo') {
      const cf = request.cf || {};
      const num = (v) => (Number.isFinite(parseFloat(v)) ? parseFloat(v) : null);
      return Response.json(
        { city: cf.city || null, lat: num(cf.latitude), lon: num(cf.longitude) },
        { headers: { 'cache-control': 'no-store' } },
      );
    }
    return env.ASSETS.fetch(request);
  },
};
