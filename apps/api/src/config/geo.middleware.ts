import type { Request, Response, NextFunction } from 'express';

const AFRICAN_COUNTRY_CODES = new Set([
  'DZ', 'AO', 'BJ', 'BW', 'BF', 'BI', 'CV', 'CM', 'CF', 'TD',
  'KM', 'CG', 'CD', 'CI', 'DJ', 'EG', 'GQ', 'ER', 'SZ', 'ET',
  'GA', 'GM', 'GH', 'GN', 'GW', 'KE', 'LS', 'LR', 'LY', 'MG',
  'MW', 'ML', 'MR', 'MU', 'MA', 'MZ', 'NA', 'NE', 'NG', 'RW',
  'ST', 'SN', 'SC', 'SL', 'SO', 'ZA', 'SS', 'SD', 'TZ', 'TG',
  'TN', 'UG', 'ZM', 'ZW', 'RE', 'YT', 'EH', 'SH',
]);

export function geoBlockAfricaMiddleware(req: Request, res: Response, next: NextFunction) {
  if (process.env.DISABLE_GEO_BLOCK === 'true') {
    return next();
  }

  const candidates = [
    req.headers['cf-ipcountry'],
    req.headers['x-vercel-ip-country'],
    req.headers['cloudfront-viewer-country'],
    req.headers['x-country-code'],
    req.headers['x-geo-country'],
  ];

  for (const raw of candidates) {
    const val = Array.isArray(raw) ? raw[0] : raw;
    if (typeof val === 'string' && /^[a-zA-Z]{2}$/.test(val.trim())) {
      const code = val.trim().toUpperCase();
      if (AFRICAN_COUNTRY_CODES.has(code)) {
        return res.status(451).json({
          statusCode: 451,
          code: 'GEO_RESTRICTED',
          country: code,
          message: 'This service is available worldwide except for African countries.',
        });
      }
      break;
    }
  }

  return next();
}
