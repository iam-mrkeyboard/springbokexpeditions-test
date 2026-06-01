import { defineStudioCMSConfig } from 'studiocms/config';
import studioCMSHTML from '@studiocms/html';
import studioCMSMD from '@studiocms/md';

export default defineStudioCMSConfig({
  dbStartPage: false,
  verbose: true,
  requireEmailVerification: false,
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
    pool: { min: 0, max: 5, idleTimeoutMillis: 30000 },
  },
  plugins: [studioCMSHTML(), studioCMSMD()],
});
