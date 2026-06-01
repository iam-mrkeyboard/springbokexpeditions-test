import { defineStudioCMSConfig } from 'studiocms/config';
import studioCMSHTML from '@studiocms/html';
import studioCMSMD from '@studiocms/md';

export default defineStudioCMSConfig({
  dbStartPage: false,
  verbose: false,
  authConfig: {
    enabled: false,
    providers: {
      usernameAndPassword: false,
      usernameAndPasswordConfig: {
        allowUserRegistration: false,
      },
    },
  },
  db: {
    dialect: 'mysql',
    // cPanel shared hosting caps max_user_connections around 10.
    // StudioCMS SDK middleware runs SDK queries on every request,
    // so we cap its pool to 1 to leave headroom for our own db.ts pool.
    pool: { min: 0, max: 1, idleTimeoutMillis: 30000 },
  },
  features: {
    dashboardConfig: {
      // Skip GET.latestVersion() DB query on every request.
      versionCheck: false,
    },
  },
  plugins: [studioCMSHTML(), studioCMSMD()],
});
