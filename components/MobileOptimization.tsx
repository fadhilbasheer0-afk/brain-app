"use client";

import { useEffect } from "react";
import { Capacitor } from "@capacitor/core";
import { StatusBar, Style } from "@capacitor/status-bar";
import { SplashScreen } from "@capacitor/splash-screen";

interface MobileOptimizationProps {
    children: React.ReactNode;
}

export function MobileOptimization({ children }: MobileOptimizationProps) {
    useEffect(() => {
        const initializeMobile = async () => {
            if (Capacitor.isNativePlatform()) {
                try {
                    // Hide splash screen
                    await SplashScreen.hide();
                    
                    // Set status bar style
                    await StatusBar.setStyle({ style: Style.Light });
                    
                    // Set status bar background color
                    await StatusBar.setBackgroundColor({ color: "#3b82f6" });
                } catch (error) {
                    console.log("Mobile initialization failed:", error);
                }
            }
        };

        initializeMobile();
    }, []);

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
            <div className="mobile-safe-area">
                {children}
            </div>
        </div>
    );
}
