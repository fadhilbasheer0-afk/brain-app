import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
    appId: 'com.tuition.app',
    appName: 'BRAIN',
    webDir: 'out',
    server: {
        androidScheme: 'https',
        url: 'https://your-app.vercel.app', // Replace with your Vercel URL
        cleartext: false,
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

export default config;
