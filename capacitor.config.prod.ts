import { CapacitorConfig } from '@capacitor/cli';

// Development configuration
const devConfig: CapacitorConfig = {
    appId: 'com.tuition.app',
    appName: 'BRAIN',
    webDir: 'out',
    server: {
        androidScheme: 'https',
        url: 'http://192.168.20.5:3000', // Your local IP
        cleartext: true,
        allowNavigation: ['*']
    },
    plugins: {
        SplashScreen: {
            launchShowDuration: 3000,
            launchAutoHide: true,
            backgroundColor: "#667eea",
            showSpinner: true,
            iosSpinnerStyle: "large",
            spinnerColor: "#ffffff",
            androidSplashResourceName: "splash",
            androidScaleType: "CENTER_CROP",
            launchFadeOutDuration: 500
        },
        StatusBar: {
            style: 'LIGHT',
            backgroundColor: '#667eea'
        },
        CapacitorHttp: {
            enabled: true
        },
        WebView: {
            allowFileAccessFromFileURLs: true,
            allowUniversalAccessFromFileURLs: true,
            enableWebContentsDebugging: true,
            initialScale: 1.0,
            minimumFontSize: 12,
            viewportWidth: 1024
        }
    }
};

// Production configuration
const prodConfig: CapacitorConfig = {
    ...devConfig,
    server: {
        androidScheme: 'https',
        url: 'https://your-brain-app.vercel.app', // Replace with your deployed URL
        cleartext: false,
        allowNavigation: ['*']
    },
    plugins: {
        ...devConfig.plugins,
        WebView: {
            ...devConfig.plugins?.WebView,
            enableWebContentsDebugging: false // Disable debugging in production
        }
    }
};

// Use environment variable to determine config
const config: CapacitorConfig = process.env.NODE_ENV === 'production' ? prodConfig : devConfig;

export default config;
