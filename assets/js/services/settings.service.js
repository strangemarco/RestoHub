const SettingsService = {
    defaultSettings: {
        theme: 'system', // 'light', 'dark', 'system'
        restaurantName: 'RestoHub',
        restaurantAddress: 'Av. Principal #123, Ciudad',
        restaurantPhone: '+1 234 567 890'
    },

    getSettings: () => {
        const stored = localStorage.getItem('restohub_settings');
        if (stored) {
            return { ...SettingsService.defaultSettings, ...JSON.parse(stored) };
        }
        return SettingsService.defaultSettings;
    },

    saveSettings: (settings) => {
        localStorage.setItem('restohub_settings', JSON.stringify(settings));
        SettingsService.applyTheme(settings.theme);
        SettingsService.updateUI();
    },

    applyTheme: (themePreference) => {
        let themeToApply = themePreference;
        if (themePreference === 'system') {
            themeToApply = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
        }
        document.documentElement.setAttribute('data-bs-theme', themeToApply);
    },

    updateUI: () => {
        const settings = SettingsService.getSettings();
        // Update elements that have specific classes or IDs
        document.querySelectorAll('.app-restaurant-name').forEach(el => {
            el.textContent = settings.restaurantName;
        });
        document.querySelectorAll('.app-restaurant-address').forEach(el => {
            el.textContent = settings.restaurantAddress;
        });
        document.querySelectorAll('.app-restaurant-phone').forEach(el => {
            el.textContent = settings.restaurantPhone;
        });
    },

    init: () => {
        const settings = SettingsService.getSettings();
        SettingsService.applyTheme(settings.theme);

        // Listen for OS theme changes if set to system
        window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', e => {
            if (SettingsService.getSettings().theme === 'system') {
                SettingsService.applyTheme('system');
            }
        });

        // Apply text updates once DOM is fully loaded
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', SettingsService.updateUI);
        } else {
            SettingsService.updateUI();
        }
    }
};

// Initialize immediately so theme applies before render
SettingsService.init();
