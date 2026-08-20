// XYZ AI Chat Page — Human-Like AI School Assistant Interface
import React, { useState, useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import {
  Send,
  Sparkles,
  Bot,
  User,
  Copy,
  Volume2,
  VolumeX,
  RotateCcw,
  RefreshCw,
  Globe,
  Terminal,
  ShieldCheck,
  CheckCircle2,
  Trash2,
  Download,
  AlertTriangle,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { apiService } from '../services/api';
import { ChatMessage, INDIAN_LANGUAGES } from '../types';
import { AiAvatar, AvatarState } from '../components/AiAvatar';
import { VoiceAssistant, speakText } from '../components/VoiceAssistant';
import { ActionCard } from '../components/ActionCard';

export const ChatPage: React.FC = () => {
  const { user, language, setLanguage, currentLangMeta } = useAuth();
  const location = useLocation();

  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputText, setInputText] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [chatError, setChatError] = useState<string | null>(null);
  const [lastSentText, setLastSentText] = useState('');
  const [conversationId, setConversationId] = useState<string>(() => `conv-${user?.id || 'demo'}-${Date.now()}`);

  // Voice & Avatar States
  const [avatarState, setAvatarState] = useState<AvatarState>('idle');
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [autoTtsEnabled, setAutoTtsEnabled] = useState(true);

  // Telemetry drawer for inspecting function calling & RBAC
  const [expandedTelemetryId, setExpandedTelemetryId] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Role based greeting message generator
  const getInitialGreeting = (): string => {
    if (!user) return "Hello! I am XYZ AI, your school assistant. How can I help you today?";
    switch (user.role) {
      case 'student':
        return `Hello ${user.name}! I am your XYZ AI academic assistant. You can ask me about your attendance, class schedule, homework, exam results, or study plans.`;
      case 'parent':
        return `Hello ${user.name}. I am XYZ AI, here to assist with your linked child's attendance, results, announcements, fees, or teacher communication.`;
      case 'teacher':
        return `Welcome ${user.name}. I am your school productivity assistant. You can ask about your assigned classes, attendance, marks, exams, remarks, or lesson planning.`;
      case 'principal':
        return `Good day Dr. ${user.name}. I am XYZ AI, your executive school management assistant. I have live access to school-wide attendance metrics, class distributions, and administrative audit logs.`;
      default:
        return "Hello! I am XYZ AI, your human-like school assistant. How can I assist you?";
    }
  };

  useEffect(() => {
    // Initial greeting
    const welcomeMsg: ChatMessage = {
      id: 'msg-welcome',
      role: 'assistant',
      content: getInitialGreeting(),
      timestamp: new Date().toISOString(),
      language
    };
    setMessages([welcomeMsg]);

    // Check if user came with initial prompt from dashboard
    if (location.state && (location.state as any).initialPrompt) {
      const prompt = (location.state as any).initialPrompt;
      setTimeout(() => {
        handleSendMessage(prompt);
      }, 400);
    }
  }, [user?.role]);

  // Scroll to bottom on new message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isProcessing]);

  // Update avatar state based on voice / processing
  useEffect(() => {
    if (isListening) {
      setAvatarState('listening');
    } else if (isProcessing) {
      setAvatarState('thinking');
    } else if (isSpeaking) {
      setAvatarState('speaking');
    } else {
      setAvatarState('idle');
    }
  }, [isListening, isProcessing, isSpeaking]);

  const handleSendMessage = async (textToSend?: string) => {
    const text = (textToSend || inputText).trim();
    if (!text || isProcessing) return;

    setInputText('');
    setChatError(null);
    setLastSentText(text);

    // Append User Message
    const userMsg: ChatMessage = {
      id: `msg-${Date.now()}-u`,
      role: 'user',
      content: text,
      timestamp: new Date().toISOString(),
      language
    };
    setMessages(prev => [...prev, userMsg]);
    setIsProcessing(true);

    try {
      const res = await apiService.sendChatMessage(text, conversationId, language);
      if (res && res.replyText) {
        const assistantMsg: ChatMessage = {
          id: `msg-${Date.now()}-reply`,
          role: 'assistant',
          content: res.replyText,
          timestamp: new Date().toISOString(),
          language: res.language || language,
          toolCalls: res.toolCalls,
          actionCard: res.actionCard,
        };
        setMessages(prev => [...prev, assistantMsg]);
        if (res.conversationId) {
          setConversationId(res.conversationId);
        }

        // Auto-play Voice TTS if enabled
        if (autoTtsEnabled && res.replyText) {
          speakText(
            res.replyText,
            language,
            () => setIsSpeaking(true),
            () => setIsSpeaking(false)
          );
        }
      } else {
        const errorMsg: ChatMessage = {
          id: `msg-${Date.now()}-err`,
          role: 'assistant',
          content: "I apologize, but I encountered an error while processing your request. Please try again.",
          timestamp: new Date().toISOString()
        };
        setMessages(prev => [...prev, errorMsg]);
      }
    } catch (err) {
      console.error('Chat error:', err);
      setChatError("I'm having trouble connecting to the AI service right now. Please try again in a moment.");
      const errorMsg: ChatMessage = {
        id: `msg-${Date.now()}-err`,
        role: 'assistant',
        content: "I could not reach the school server. Please verify your connection.",
        timestamp: new Date().toISOString()
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    event.stopPropagation();
    void handleSendMessage();
  };

  const handleRetry = () => {
    if (lastSentText && !isProcessing) void handleSendMessage(lastSentText);
  };

  // Role prompt suggestions
  const getSuggestedPrompts = () => {
    const role = user?.role || 'student';
    switch (role) {
      case 'student':
        return [
          'What is my attendance percentage?',
          'Give my question paper for Mathematics',
          'Show my evaluated answer sheet',
          'What is photosynthesis?'
        ];
      case 'parent':
        return [
          "What is Rahul's attendance percentage?",
          'Show marks and exam results for Rahul',
          'I want to book a consultation with Mrs. Sharma'
        ];
      case 'teacher':
        return [
          'Mark Rahul Sharma absent for today',
          'Show question papers for Class 10-A',
          'Review evaluated answer scripts'
        ];
      case 'principal':
        return [
          'What is the school-wide attendance today?',
          'Which classes are below 90% attendance?',
          'Show published question papers and results'
        ];
    }
  };

  const handleActionConfirm = async (confirmedData: any) => {
    // When a teacher confirms attendance change or parent confirms call
    if (confirmedData.action === 'mark_attendance') {
      const confirmText = `Yes, confirm mark ${confirmedData.studentName} as ${confirmedData.newStatus}`;
      handleSendMessage(confirmText);
    } else if (confirmedData.action === 'create_call_request') {
      const confirmText = `Yes, please submit the call request for ${confirmedData.target}`;
      handleSendMessage(confirmText);
    }
  };

  const handleClearChat = () => {
    const freshWelcome: ChatMessage = {
      id: 'msg-welcome-fresh',
      role: 'assistant',
      content: getInitialGreeting(),
      timestamp: new Date().toISOString(),
      language
    };
    setMessages([freshWelcome]);
    setConversationId(`conv-${user?.id || 'demo'}-${Date.now()}`);
  };

  const handleExportTranscript = () => {
    const transcript = messages
      .map(m => `[${m.role.toUpperCase()}] (${new Date(m.timestamp).toLocaleTimeString()}): ${m.content}`)
      .join('\n\n');

    const blob = new Blob([transcript], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `XYZ-AI-Transcript-${new Date().toISOString().slice(0, 10)}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleCopyResponse = async (content: string) => {
    await navigator.clipboard?.writeText(content);
  };

  const handleRegenerate = (messageId: string) => {
    const messageIndex = messages.findIndex(message => message.id === messageId);
    const previousUserMessage = messageIndex > 0
      ? [...messages.slice(0, messageIndex)].reverse().find(message => message.role === 'user')
      : undefined;
    if (previousUserMessage) handleSendMessage(previousUserMessage.content);
  };

  return (
    <div className="flex-1 flex flex-col h-[calc(100vh-4rem)] bg-slate-950 text-slate-100 overflow-hidden">
      {/* Top AI Status & Control Bar */}
      <div className="px-4 py-2.5 border-b border-slate-800 bg-slate-900/90 backdrop-blur-md flex flex-wrap items-center justify-between gap-3 shrink-0">
        {/* Left: Avatar Mini + Persona Info */}
        <div className="flex items-center gap-3">
          <AiAvatar state={avatarState} size="sm" showBadge={false} />
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-sm text-white font-['Outfit']">XYZ AI Assistant</span>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 font-semibold border border-indigo-500/30 capitalize">
                {user?.role || 'Guest'} Persona
              </span>
            </div>
            <div className="text-[11px] text-slate-400">
              Language: <strong className="text-cyan-400">{currentLangMeta.name} ({currentLangMeta.native})</strong>
            </div>
          </div>
        </div>

        {/* Right: Language Pill, Auto-TTS Toggle, Clear & Export */}
        <div className="flex items-center gap-2">
          <label className="flex items-center gap-1.5 text-[11px] text-slate-400">
            <Globe className="w-3.5 h-3.5 text-cyan-400" />
            <select
              value={language}
              onChange={(event) => setLanguage(event.target.value)}
              className="bg-slate-800 border border-slate-700 rounded-lg px-2 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-cyan-500"
              aria-label="Assistant language"
            >
              {INDIAN_LANGUAGES.map(option => (
                <option key={option.code} value={option.code}>{option.native}</option>
              ))}
            </select>
          </label>

          {/* Auto Voice Output Toggle */}
          <button
            id="tts-toggle-btn"
            onClick={() => setAutoTtsEnabled(!autoTtsEnabled)}
            className={`px-2.5 py-1.5 rounded-lg border text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer ${
              autoTtsEnabled
                ? 'bg-cyan-500/15 text-cyan-300 border-cyan-500/40'
                : 'bg-slate-800 text-slate-400 border-slate-700'
            }`}
            title="Toggle Automatic Speech Synthesis Feedback"
          >
            {autoTtsEnabled ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
            <span className="hidden sm:inline">Voice TTS</span>
          </button>

          {/* Export Transcript */}
          <button
            onClick={handleExportTranscript}
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition-colors"
            title="Download conversation transcript"
          >
            <Download className="w-4 h-4" />
          </button>

          {/* Reset Conversation */}
          <button
            onClick={handleClearChat}
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition-colors"
            title="Clear Chat and Start Fresh"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Messages Scroll Area */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 max-w-4xl w-full mx-auto">
        {messages.map((msg) => {
          const isUser = msg.role === 'user';
          return (
            <div
              key={msg.id}
              className={`flex flex-col ${isUser ? 'items-end' : 'items-start'} space-y-1`}
            >
              <div className="flex items-start gap-2.5 max-w-[85%] sm:max-w-[75%]">
                {!isUser && (
                  <div className="w-7 h-7 rounded-lg bg-indigo-600/30 border border-indigo-500/40 flex items-center justify-center text-cyan-400 shrink-0 mt-0.5">
                    <Bot className="w-4 h-4" />
                  </div>
                )}

                <div className="flex flex-col">
                  {/* Bubble */}
                  <div
                    className={`p-3.5 rounded-2xl text-xs sm:text-sm leading-relaxed ${
                      isUser
                        ? 'bg-indigo-600 text-white rounded-br-none shadow-md'
                        : 'bg-slate-900 border border-slate-800 text-slate-100 rounded-tl-none shadow-lg'
                    }`}
                  >
                    <div className="whitespace-pre-wrap">{msg.content}</div>

                    {/* Rich Action Card if present */}
                    {msg.actionCard && (
                      <ActionCard
                        type={msg.actionCard.type}
                        data={msg.actionCard.data}
                        onConfirm={handleActionConfirm}
                        onCancel={() => handleSendMessage("Cancel this action.")}
                      />
                    )}
                  </div>

                  {/* Message Footer (Timestamp, Speak Button, Tool Telemetry Toggle) */}
                  <div className="flex items-center gap-2 mt-1 px-1 text-[10px] text-slate-400">
                    <span>{new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>

                    {!isUser && (
                      <>
                        <button
                          onClick={() => speakText(msg.content, language, () => setIsSpeaking(true), () => setIsSpeaking(false))}
                          className="hover:text-cyan-400 transition-colors flex items-center gap-1 cursor-pointer"
                          title="Read message aloud"
                        >
                          <Volume2 className="w-3 h-3" />
                          <span>Listen</span>
                        </button>
                        <button onClick={() => handleCopyResponse(msg.content)} className="hover:text-cyan-400 transition-colors flex items-center gap-1 cursor-pointer" title="Copy response">
                          <Copy className="w-3 h-3" />
                          <span>Copy</span>
                        </button>
                        <button onClick={() => handleRegenerate(msg.id)} disabled={isProcessing} className="hover:text-cyan-400 transition-colors flex items-center gap-1 cursor-pointer disabled:opacity-40" title="Regenerate response">
                          <RefreshCw className="w-3 h-3" />
                          <span>Regenerate</span>
                        </button>
                      </>
                    )}

                    {/* Tool Telemetry Inspector Pill */}
                    {msg.toolCalls && msg.toolCalls.length > 0 && (
                      <button
                        onClick={() => setExpandedTelemetryId(expandedTelemetryId === msg.id ? null : msg.id)}
                        className="text-indigo-400 hover:text-indigo-300 flex items-center gap-0.5 cursor-pointer font-mono font-bold"
                      >
                        <Terminal className="w-3 h-3" />
                        <span>Tools ({msg.toolCalls.length})</span>
                        {expandedTelemetryId === msg.id ? <ChevronUp className="w-2.5 h-2.5" /> : <ChevronDown className="w-2.5 h-2.5" />}
                      </button>
                    )}
                  </div>

                  {/* Expandable Tool Execution Telemetry Drawer */}
                  {expandedTelemetryId === msg.id && msg.toolCalls && (
                    <div className="mt-2 p-3 rounded-xl bg-slate-950 border border-indigo-500/30 text-[11px] font-mono text-slate-300 space-y-2 animate-fadeIn max-w-lg">
                      <div className="flex items-center justify-between text-indigo-400 font-bold border-b border-slate-800 pb-1">
                        <span className="flex items-center gap-1">
                          <Terminal className="w-3.5 h-3.5" />
                          Function Calling Telemetry
                        </span>
                        <span className="text-[10px] px-1.5 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-800">
                          RBAC Verified
                        </span>
                      </div>
                      {msg.toolCalls.map((tc, idx) => (
                        <div key={idx} className="space-y-1">
                          <div className="text-cyan-300 font-semibold">
                            → {tc.toolName}({JSON.stringify(tc.args)})
                          </div>
                          <div className="text-slate-400 bg-slate-900/90 p-2 rounded border border-slate-800 max-h-24 overflow-y-auto">
                            Result: {JSON.stringify(tc.result, null, 2)}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {isUser && (
                  <div className="w-7 h-7 rounded-lg bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-300 shrink-0 mt-0.5">
                    <User className="w-4 h-4" />
                  </div>
                )}
              </div>
            </div>
          );
        })}

        {/* AI Typing Indicator */}
        {isProcessing && (
          <div className="flex items-start gap-2.5 max-w-[85%]">
            <div className="w-7 h-7 rounded-lg bg-indigo-600/30 border border-indigo-500/40 flex items-center justify-center text-cyan-400 shrink-0">
              <Bot className="w-4 h-4 animate-spin" />
            </div>
            <div className="p-3.5 rounded-2xl bg-slate-900 border border-slate-800 text-xs text-slate-400 flex items-center gap-2">
              <div className="flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-bounce" />
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-bounce [animation-delay:0.2s]" />
                <span className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-bounce [animation-delay:0.4s]" />
              </div>
              <span>Processing with role-aware intelligence...</span>
            </div>
          </div>
        )}

        {chatError && (
          <div className="flex items-center justify-between gap-3 p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-xs text-rose-200">
            <span>{chatError}</span>
            <button type="button" onClick={handleRetry} className="px-2.5 py-1 rounded-lg bg-rose-500/20 hover:bg-rose-500/30 text-rose-100 font-semibold">Retry</button>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Suggested Question Chips (Context-Aware) */}
      <div className="px-4 py-2 border-t border-slate-850 bg-slate-900/60 max-w-4xl w-full mx-auto overflow-x-auto">
        <div className="flex items-center gap-2 whitespace-nowrap">
          <span className="text-[11px] font-bold text-slate-400 flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-cyan-400" />
            Suggested:
          </span>
          {getSuggestedPrompts().map((p, idx) => (
            <button
              key={idx}
              onClick={() => handleSendMessage(p)}
              disabled={isProcessing}
              className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs text-slate-300 hover:text-white transition-colors cursor-pointer"
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      {/* Bottom Message Input Bar with Voice Assistant */}
      <div className="p-3 sm:p-4 border-t border-slate-800 bg-slate-900/90 backdrop-blur-md max-w-4xl w-full mx-auto">
        <form
          onSubmit={handleSubmit}
          className="flex items-center gap-2.5"
        >
          {/* Voice Microphone Controller */}
          <VoiceAssistant
            onTranscript={(transcript) => {
              setInputText(transcript);
              handleSendMessage(transcript);
            }}
            isListening={isListening}
            setIsListening={setIsListening}
            isSpeaking={isSpeaking}
            setIsSpeaking={setIsSpeaking}
            language={language}
            autoSpeak={autoTtsEnabled}
          />

          {/* Text Input */}
          <div className="flex-1 relative">
            <input
              id="ai-chat-input"
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder={`Ask in ${currentLangMeta.name} or type attendance, schedule, leave...`}
              disabled={isProcessing}
              className="w-full pl-4 pr-10 py-3 rounded-2xl bg-slate-800/90 border border-slate-700 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-colors"
            />
          </div>

          {/* Send Button */}
          <button
            id="ai-chat-send-btn"
            type="submit"
            disabled={!inputText.trim() || isProcessing}
            className="p-3 rounded-2xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 text-white font-semibold transition-all shadow-md cursor-pointer flex items-center justify-center"
          >
            <Send className="w-5 h-5" />
          </button>
        </form>
      </div>
    </div>
  );
};
