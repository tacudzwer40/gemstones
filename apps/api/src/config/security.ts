export const securityConfig = {
  jwtSecret: process.env.JWT_SECRET || 'dev-secret',
  jwtRefreshSecret: process.env.JWT_REFRESH_SECRET || 'dev-refresh-secret',
  jwtExpiresIn: '1h',
  refreshExpiresIn: '7d',
  bcryptRounds: 12,
};
