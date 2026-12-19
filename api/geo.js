module.exports = function handler(req, res) {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store, max-age=0');

  var h = (req && req.headers) || {};
  var lat = parseFloat(h['x-vercel-ip-latitude']);
  var lng = parseFloat(h['x-vercel-ip-longitude']);
  var cityRaw = h['x-vercel-ip-city'];
  var city = '';
  if (typeof cityRaw === 'string' && cityRaw) {
    try {
      city = decodeURIComponent(cityRaw);
    } catch (_) {
      city = cityRaw;
    }
  }
  var region = typeof h['x-vercel-ip-country-region'] === 'string' ? h['x-vercel-ip-country-region'] : '';
  var country = typeof h['x-vercel-ip-country'] === 'string' ? h['x-vercel-ip-country'] : '';

  if (Number.isFinite(lat) && Number.isFinite(lng)) {
    res.status(200).json({
      ok: true,
      source: 'vercel-ip',
      lat: lat,
      lng: lng,
      city: city,
      region: region,
      country: country
    });
  } else {
    res.status(200).json({
      ok: false,
      source: 'vercel-ip',
      lat: null,
      lng: null,
      city: '',
      region: '',
      country: ''
    });
  }
};
