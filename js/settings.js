
document.addEventListener("DOMContentLoaded", () => {
    const languageSelect = document.getElementById("voice-language");
    const voiceToggle = document.getElementById("voice-enabled");
    const textSizeSelect = document.getElementById("text-size");
    const saveButton = document.getElementById("save-settings");
    const resetButton = document.getElementById("reset-progress");

    const SETTINGS_KEY = "easyMathSettings";

    const defaultSettings = {
        language: "en-US",
        voiceEnabled: true,
        textSize: "medium"
    };

    function getSettings() {
        try {
            const saved = localStorage.getItem(SETTINGS_KEY);
            return saved
                ? { ...defaultSettings, ...JSON.parse(saved) }
                : { ...defaultSettings };
        } catch (error) {
            return { ...defaultSettings };
        }
    }

    function applySettings(settings) {
        if (languageSelect) {
            languageSelect.value = settings.language;
        }

        if (voiceToggle) {
            voiceToggle.checked = settings.voiceEnabled;
        }

        if (textSizeSelect) {
            textSizeSelect.value = settings.textSize;
        }

        if (window.VoiceAssistant) {
            VoiceAssistant.setLanguage(settings.language);
            VoiceAssistant.setEnabled(settings.voiceEnabled);
        }

        document.documentElement.dataset.textSize = settings.textSize;
    }

    function saveSettings() {
        const settings = {
            language: languageSelect
                ? languageSelect.value
                : defaultSettings.language,

            voiceEnabled: voiceToggle
                ? voiceToggle.checked
                : defaultSettings.voiceEnabled,

            textSize: textSizeSelect
                ? textSizeSelect.value
                : defaultSettings.textSize
        };

        localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
        applySettings(settings);

        alert("Settings saved successfully!");
    }

    function resetProgress() {
        const confirmed = confirm(
            "Are you sure you want to reset all your learning progress? This cannot be undone."
        );

        if (!confirmed) return;

        if (window.Progress) {
            Progress.reset();
        }

        alert("Your learning progress has been reset.");
        location.reload();
    }

    const savedSettings = getSettings();
    applySettings(savedSettings);

    if (saveButton) {
        saveButton.addEventListener("click", saveSettings);
    }

    if (resetButton) {
        resetButton.addEventListener("click", resetProgress);
    }
});
