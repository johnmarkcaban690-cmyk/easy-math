
const VoiceAssistant = {
    language: localStorage.getItem("easyMathVoiceLanguage") || "en-US",
    enabled: localStorage.getItem("easyMathVoiceEnabled") !== "false",

    speak(text) {
        if (!this.enabled || !("speechSynthesis" in window)) {
            return;
        }

        window.speechSynthesis.cancel();

        const speech = new SpeechSynthesisUtterance(text);
        speech.lang = this.language;
        speech.rate = 0.9;
        speech.pitch = 1;
        speech.volume = 1;

        const voices = window.speechSynthesis.getVoices();

        const selectedVoice = voices.find(voice =>
            voice.lang.toLowerCase().startsWith(
                this.language.toLowerCase().split("-")[0]
            )
        );

        if (selectedVoice) {
            speech.voice = selectedVoice;
        }

        window.speechSynthesis.speak(speech);
    },

    stop() {
        if ("speechSynthesis" in window) {
            window.speechSynthesis.cancel();
        }
    },

    setLanguage(language) {
        this.language = language;
        localStorage.setItem("easyMathVoiceLanguage", language);
    },

    setEnabled(enabled) {
        this.enabled = enabled;
        localStorage.setItem("easyMathVoiceEnabled", enabled);

        if (!enabled) {
            this.stop();
        }
    },

    readAnswer(answer) {
        const message = this.language === "fil-PH"
            ? "Ang imong tubag kay " + answer
            : "Your answer is " + answer;

        this.speak(message);
    }
};

// Load available browser voices
if ("speechSynthesis" in window) {
    window.speechSynthesis.onvoiceschanged = () => {
        window.speechSynthesis.getVoices();
    };
}
