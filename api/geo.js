// Ubicación aproximada del visitante según las cabeceras geo de Vercel.
// Solo se devuelve al mismo visitante: no se guarda ni se registra nada.
module.exports = (req, res) => {
  const h = req.headers;
  const decode = (v) => {
    if (!v) return null;
    try { return decodeURIComponent(v); } catch (e) { return v; }
  };
  const num = (v) => {
    const n = parseFloat(v);
    return Number.isFinite(n) ? n : null;
  };
  const lat = num(h["x-vercel-ip-latitude"]);
  const lon = num(h["x-vercel-ip-longitude"]);

  res.setHeader("Cache-Control", "private, no-store, max-age=0");
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.statusCode = 200;
  res.end(JSON.stringify({
    city: decode(h["x-vercel-ip-city"]),
    country: h["x-vercel-ip-country"] || null,
    lat,
    lon,
  }));
};
