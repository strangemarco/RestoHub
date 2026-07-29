document.addEventListener('DOMContentLoaded', () => {
    
    // Load current settings into form
    const loadSettings = () => {
        const settings = SettingsService.getSettings();
        
        // Theme
        const themeRadios = document.getElementsByName('themeRadio');
        themeRadios.forEach(radio => {
            if (radio.value === settings.theme) {
                radio.checked = true;
            }
        });

        // Restaurant Data
        document.getElementById('conf-name').value = settings.restaurantName || '';
        document.getElementById('conf-address').value = settings.restaurantAddress || '';
        document.getElementById('conf-phone').value = settings.restaurantPhone || '';
    };

    // Save settings
    document.getElementById('btn-save-settings').addEventListener('click', () => {
        const form = document.getElementById('form-restaurant');
        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }

        // Get selected theme
        let selectedTheme = 'system';
        document.getElementsByName('themeRadio').forEach(radio => {
            if (radio.checked) selectedTheme = radio.value;
        });

        const newSettings = {
            theme: selectedTheme,
            restaurantName: document.getElementById('conf-name').value,
            restaurantAddress: document.getElementById('conf-address').value,
            restaurantPhone: document.getElementById('conf-phone').value
        };

        SettingsService.saveSettings(newSettings);

        // Visual feedback
        const btn = document.getElementById('btn-save-settings');
        const originalText = btn.innerHTML;
        btn.innerHTML = '<i class="bi bi-check2-all me-2"></i>¡Guardado!';
        btn.classList.replace('btn-success', 'btn-primary');
        
        setTimeout(() => {
            btn.innerHTML = originalText;
            btn.classList.replace('btn-primary', 'btn-success');
        }, 2000);
    });

    // Real-time theme preview and autosave
    document.getElementsByName('themeRadio').forEach(radio => {
        radio.addEventListener('change', (e) => {
            if (e.target.checked) {
                // Apply visually
                SettingsService.applyTheme(e.target.value);
                
                // Autosave just the theme so it persists even if they don't click Save
                const currentSettings = SettingsService.getSettings();
                currentSettings.theme = e.target.value;
                SettingsService.saveSettings(currentSettings);
            }
        });
    });

    loadSettings();
});
