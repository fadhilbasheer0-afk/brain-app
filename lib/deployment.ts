// Production configuration for deployment
export const PRODUCTION_CONFIG = {
  // Vercel deployment
  vercel: {
    url: 'https://your-brain-app.vercel.app',
    description: 'Free, easy deployment with automatic HTTPS'
  },
  
  // Railway deployment
  railway: {
    url: 'https://your-brain-app.up.railway.app',
    description: 'Simple backend deployment with database'
  },
  
  // Self-hosted
  selfHosted: {
    url: 'https://your-domain.com',
    description: 'Full control with your own server'
  }
};

// Deployment checklist
export const DEPLOYMENT_CHECKLIST = {
  preDeployment: [
    '✅ Test all features locally',
    '✅ Update environment variables',
    '✅ Set up production database',
    '✅ Configure CORS settings',
    '✅ Test mobile app with production URL'
  ],
  
  postDeployment: [
    '✅ Update mobile app URL',
    '✅ Rebuild and distribute APK',
    '✅ Test on real devices',
    '✅ Monitor performance',
    '✅ Set up analytics'
  ]
};
