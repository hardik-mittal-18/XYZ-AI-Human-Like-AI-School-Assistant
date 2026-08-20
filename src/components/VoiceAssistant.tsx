// Web Speech API Voice Controller (Speech-to-Text & Text-to-Speech)
import React, { useState, useEffect, useRef } from 'react';
import { Mic, MicOff, Volume2, VolumeX, AlertCircle } from 'lucide-react';
import { INDIAN_LANGUAGES } from '../types';

interface VoiceAssistantProps {
  onTranscript: (transcript: string) => void;
  isListening: boolean;
  setIsListening: (val: boolean) => void;
  isSpeaking: boolean;
  setIsSpeaking: (val: boolean) => void;
  language: string;
  autoSpeak?: boolean;
}

export const VoiceAssistant: React.FC<VoiceAssistantProps> = ({
  onTranscript,
  isListening,
  setIsListening,
  isSpeaking,
  setIsSpeaking,
  language,
  autoSpeak = true
}) => {
  const [speechSupported, setSpeechSupported] = useState<boolean>(true);
  const [ttsSupported, setTtsSupported] = useState<boolean>(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const recognitionRef = useRef<any>(null);

  // Map our language codes to standard BCP 47 locale codes for Speech Recognition & TTS
  const langLocaleMap: Record<string, string> = {
    en: 'en-IN',
    hi: 'hi-IN',
    ta: 'ta-IN',
    te: 'te-IN',
    mr: 'mr-IN',
    bn: 'bn-IN',
    gu: 'gu-IN',
    pa: 'pa-IN',
    kn: 'kn-IN',
    ml: 'ml-IN',
    ur: 'ur-PK'
  };

  useEffect(() => {
    // Check Speech Recognition support
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setSpeechSupported(false);
    } else {
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = false;
      recognition.lang = langLocaleMap[language] || 'en-IN';

      recognition.onstart = () => {
        setIsListening(true);
        setErrorMessage(null);
      };

      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        if (transcript) {
          onTranscript(transcript);
        }
      };

      recognition.onerror = (event: any) => {
        console.warn('Speech recognition event notice:', event.error);
        if (event.error === 'not-allowed') {
          setErrorMessage('Microphone access denied. Please allow microphone permissions in your browser.');
        } else if (event.error !== 'no-speech') {
          setErrorMessage(`Speech recognition error: ${event.error}`);
        }
        setIsListening(false);
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current = recognition;
    }

    // Check TTS support
    if (!window.speechSynthesis) {
      setTtsSupported(false);
    }
  }, [language]);

  const toggleListening = () => {
    if (!speechSupported) {
      setErrorMessage('Speech recognition is not supported in this browser environment. You can type your question.');
      return;
    }

    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
    } else {
      // Stop ongoing speech
      if (window.speechSynthesis) {
        window.speechSynthesis.cancel();
        setIsSpeaking(false);
      }
      try {
        if (recognitionRef.current) {
          recognitionRef.current.lang = langLocaleMap[language] || 'en-IN';
          recognitionRef.current.start();
        }
      } catch (err) {
        console.warn('Mic start notice:', err);
      }
    }
  };

  const stopSpeaking = () => {
    if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    }
  };

  return (
    <div className="flex flex-col items-center">
      {errorMessage && (
        <div className="mb-2 text-xs text-amber-400 bg-amber-950/60 border border-amber-500/30 rounded-lg px-2.5 py-1.5 flex items-center gap-1.5 animate-fadeIn">
          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
          <span>{errorMessage}</span>
          <button type="button" onClick={() => setErrorMessage(null)} className="ml-1 hover:text-white">✕</button>
        </div>
      )}

      <div className="flex items-center gap-2">
        {/* Microphone Toggle Button */}
        <button
          id="voice-mic-btn"
          type="button"
          onClick={toggleListening}
          className={`p-3 rounded-full transition-all duration-300 flex items-center justify-center shadow-md relative ${
            isListening
              ? 'bg-rose-500 text-white shadow-rose-500/50 ring-4 ring-rose-500/30 animate-pulse'
              : 'bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white border border-slate-700'
          }`}
          title={isListening ? 'Stop listening' : 'Speak to XYZ AI (Speech-to-Text)'}
        >
          {isListening ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
        </button>

        {/* Audio Mute/Stop Button when Assistant is speaking */}
        {isSpeaking && (
          <button
            id="voice-stop-btn"
            type="button"
            onClick={stopSpeaking}
            className="p-2.5 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 hover:bg-cyan-500/30 transition-colors"
            title="Stop AI voice output"
          >
            <VolumeX className="w-4 h-4 animate-pulse" />
          </button>
        )}
      </div>
    </div>
  );
};

// Global Helper to speak text aloud using browser TTS
export function speakText(text: string, langCode: string = 'en', onStart?: () => void, onEnd?: () => void) {
  if (!window.speechSynthesis) return;

  window.speechSynthesis.cancel();

  // Strip Markdown characters and URLs for cleaner speech
  const cleanText = text
    .replace(/[*_#`~]/g, '')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .trim();

  const utterance = new SpeechSynthesisUtterance(cleanText);

  const langLocaleMap: Record<string, string> = {
    en: 'en-IN',
    hi: 'hi-IN',
    ta: 'ta-IN',
    te: 'te-IN',
    mr: 'mr-IN',
    bn: 'bn-IN',
    gu: 'gu-IN',
    pa: 'pa-IN',
    kn: 'kn-IN',
    ml: 'ml-IN',
    ur: 'ur-PK'
  };

  utterance.lang = langLocaleMap[langCode] || 'en-IN';
  utterance.rate = 1.0;
  utterance.pitch = 1.0;

  utterance.onstart = () => {
    if (onStart) onStart();
  };

  utterance.onend = () => {
    if (onEnd) onEnd();
  };

  utterance.onerror = () => {
    if (onEnd) onEnd();
  };

  window.speechSynthesis.speak(utterance);
}
