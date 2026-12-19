# Cloudflare configuration notes

- Enable WAF, bot management, rate limiting, and TLS 1.2/1.3.
- Add geo-based WAF custom rule to block **all African countries** (service available worldwide except Africa):
  - Expression: `(ip.geoip.continent eq "AF")` or `(ip.src.country in {"DZ" "AO" "BJ" "BW" "BF" "BI" "CV" "CM" "CF" "TD" "KM" "CG" "CD" "CI" "DJ" "EG" "GQ" "ER" "SZ" "ET" "GA" "GM" "GH" "GN" "GW" "KE" "LS" "LR" "LY" "MG" "MW" "ML" "MR" "MU" "MA" "MZ" "NA" "NE" "NG" "RW" "ST" "SN" "SC" "SL" "SO" "ZA" "SS" "SD" "TZ" "TG" "TN" "UG" "ZM" "ZW" "RE" "YT" "EH" "SH"})`
  - Action: Block (or custom HTTP 451 response).
- Application-level fallback: `apps/web/src/middleware.ts` and `apps/api/src/config/geo.middleware.ts` also inspect `cf-ipcountry`, `x-vercel-ip-country`, `cloudfront-viewer-country`, and `x-country-code` headers and enforce the same 54-country African block.
- Enable caching for static assets and image optimization.
- Use Argo Smart Routing and CDN caching for performance.
