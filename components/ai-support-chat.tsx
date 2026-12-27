'use client';

import { useState, useRef, useEffect } from 'react';
import { MessageCircle, Send, Sparkles, Image as ImageIcon, Smile, Loader2, Camera, X, Mic, MicOff, Square, Volume2, VolumeX } from 'lucide-react';
import EmojiPicker, { EmojiStyle, Theme } from 'emoji-picker-react';

const OFFICIAL_WHATSAPP_LINK = 'https://wa.me/6282257660240';

interface SpeechRecognitionEvent {
  results: SpeechRecognitionResultList;
  resultIndex: number;
}

interface SpeechRecognitionErrorEvent {
  error: string;
  message: string;
}

export function AISupportChat() {
  const [messages, setMessages] = useState<{ role: 'user' | 'ai'; content: string; image?: string }[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [whatsappLink, setWhatsappLink] = useState('');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [cameraPermission, setCameraPermission] = useState<'granted' | 'denied' | 'prompt'>('prompt');
  const [micPermission, setMicPermission] = useState<'granted' | 'denied' | 'prompt'>('prompt');
  const [isRecording, setIsRecording] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [speechSupported, setSpeechSupported] = useState(true);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);

  const [isSpeaking, setIsSpeaking] = useState(false);
  const [autoSpeak, setAutoSpeak] = useState(true);
  const [speakingMessageId, setSpeakingMessageId] = useState<number | null>(null);
  const [indonesianVoice, setIndonesianVoice] = useState<SpeechSynthesisVoice | null>(null);
  const [ttsSupported, setTtsSupported] = useState(true);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const galleryInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);
  const recognitionRef = useRef<any>(null);
  const emojiPickerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const darkModeMediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    setIsDarkMode(darkModeMediaQuery.matches);
    
    const handleChange = (e: MediaQueryListEvent) => {
      setIsDarkMode(e.matches);
    };
    
    darkModeMediaQuery.addEventListener('change', handleChange);
    return () => darkModeMediaQuery.removeEventListener('change', handleChange);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (emojiPickerRef.current && !emojiPickerRef.current.contains(event.target as Node)) {
        setShowEmojiPicker(false);
      }
    };

    if (showEmojiPicker) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showEmojiPicker]);

  const checkCameraPermission = async () => {
    try {
      const result = await navigator.permissions.query({ name: 'camera' as PermissionName });
      setCameraPermission(result.state as 'granted' | 'denied' | 'prompt');
      result.onchange = () => {
        setCameraPermission(result.state as 'granted' | 'denied' | 'prompt');
      };
    } catch (err) {
      console.error('Camera permission check failed:', err);
    }
  };

  const checkMicPermission = async () => {
    try {
      const result = await navigator.permissions.query({ name: 'microphone' as PermissionName });
      setMicPermission(result.state as 'granted' | 'denied' | 'prompt');
      result.onchange = () => {
        setMicPermission(result.state as 'granted' | 'denied' | 'prompt');
      };
    } catch (err) {
      console.error('Mic permission check failed:', err);
    }
  };

  useEffect(() => {
    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setSpeechSupported(false);
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = 'id-ID';
    recognition.maxAlternatives = 1;

    recognition.onstart = () => {
      setIsListening(true);
      setIsRecording(true);
      stopSpeaking();
    };

    recognition.onresult = (event: SpeechRecognitionEvent) => {
      let finalTranscript = '';
      let interimTranscript = '';

      for (let i = event.resultIndex; i < event.results.length; i++) {
        const transcript = event.results[i][0].transcript;
        if (event.results[i].isFinal) {
          finalTranscript += transcript + ' ';
        } else {
          interimTranscript += transcript;
        }
      }

      if (finalTranscript) {
        setInput((prev) => (prev + ' ' + finalTranscript).trim());
      }
    };

    recognition.onerror = (event: SpeechRecognitionErrorEvent) => {
      console.error('Speech recognition error:', event.error);
      setIsRecording(false);
      setIsListening(false);

      if (event.error === 'not-allowed') {
        setMicPermission('denied');
        alert('Microphone permission denied. Please enable it in browser settings.');
      } else if (event.error === 'no-speech') {
        alert('No speech detected. Please try again.');
      } else if (event.error === 'network') {
        alert('Network error. Please check your connection.');
      }
    };

    recognition.onend = () => {
      setIsRecording(false);
      setIsListening(false);
    };

    recognitionRef.current = recognition;

    return () => {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch (e) {
        }
      }
    };
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.speechSynthesis) {
      setTtsSupported(false);
      return;
    }

    const loadVoices = () => {
      const voices = window.speechSynthesis.getVoices();
      if (voices.length === 0) return;

      const idVoice = voices.find((v) => v.lang.toLowerCase().startsWith('id'));
      if (idVoice) {
        setIndonesianVoice(idVoice);
      } else {
        const enVoice = voices.find((v) => v.lang.toLowerCase().startsWith('en'));
        if (enVoice) setIndonesianVoice(enVoice);
      }
    };

    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;

    return () => {
      window.speechSynthesis.cancel();
    };
  }, []);

  useEffect(() => {
    checkCameraPermission();
    checkMicPermission();
  }, []);

  const requestCameraPermission = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      stream.getTracks().forEach((track) => track.stop());
      setCameraPermission('granted');
      return true;
    } catch (err) {
      setCameraPermission('denied');
      alert('Camera permission denied. Please enable camera access in your browser settings.');
      return false;
    }
  };

  const requestMicPermission = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      stream.getTracks().forEach((track) => track.stop());
      setMicPermission('granted');
      return true;
    } catch (err) {
      setMicPermission('denied');
      alert('Microphone permission denied. Please enable it in your browser settings.');
      return false;
    }
  };

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        alert('File size must be less than 5MB');
        return;
      }

      if (!file.type.startsWith('image/')) {
        alert('Please select an image file');
        return;
      }

      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
    e.target.value = '';
  };

  const handleCameraClick = async () => {
    if (cameraPermission === 'denied') {
      alert('Camera permission denied. Please enable it in browser settings.');
      return;
    }

    if (cameraPermission !== 'granted') {
      const granted = await requestCameraPermission();
      if (!granted) return;
    }

    cameraInputRef.current?.click();
  };

  const handleGalleryClick = () => {
    galleryInputRef.current?.click();
  };

  const handleMicClick = async () => {
    if (!speechSupported) {
      alert('Speech recognition is not supported in your browser. Please use Chrome, Edge, or Safari.');
      return;
    }

    if (isRecording) {
      recognitionRef.current?.stop();
      return;
    }

    if (micPermission === 'denied') {
      alert('Microphone permission denied. Please enable it in browser settings.');
      return;
    }

    if (micPermission !== 'granted') {
      const granted = await requestMicPermission();
      if (!granted) return;
    }

    try {
      recognitionRef.current?.start();
    } catch (err) {
      console.error('Failed to start recognition:', err);
    }
  };

  const handleEmojiClick = (emojiObject: any) => {
    const emoji = emojiObject.emoji;
    const textarea = textareaRef.current;
    
    if (textarea) {
      const start = textarea.selectionStart;
      const end = textarea.selectionEnd;
      const newValue = input.substring(0, start) + emoji + input.substring(end);
      setInput(newValue);

      setTimeout(() => {
        textarea.focus();
        const newPos = start + emoji.length;
        textarea.setSelectionRange(newPos, newPos);
      }, 0);
    } else {
      setInput(prev => prev + emoji);
    }

    if (window.innerWidth < 768) {
      setShowEmojiPicker(false);
    }
  };

  const removeSelectedImage = () => {
    setSelectedImage(null);
  };

  const stopSpeaking = () => {
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      setSpeakingMessageId(null);
    }
  };

  const speakText = (text: string, messageId: number) => {
    if (!ttsSupported || !window.speechSynthesis) {
      alert('Text-to-speech is not supported in your browser.');
      return;
    }

    window.speechSynthesis.cancel();

    const cleanText = text
      .replace(/```[\s\S]*?```/g, 'kode')
      .replace(/`([^`]+)`/g, '$1')
      .replace(/\*\*([^*]+)\*\*/g, '$1')
      .replace(/\*([^*]+)\*/g, '$1')
      .replace(/#{1,6}\s+/g, '')
      .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
      .replace(/https?:\/\/[^\s]+/g, 'tautan')
      .replace(/\n+/g, '. ')
      .trim();

    if (!cleanText) return;

    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.lang = 'id-ID';
    utterance.rate = 1.0;
    utterance.pitch = 1.0;
    utterance.volume = 1.0;

    if (indonesianVoice) {
      utterance.voice = indonesianVoice;
    }

    utterance.onstart = () => {
      setIsSpeaking(true);
      setSpeakingMessageId(messageId);
    };

    utterance.onend = () => {
      setIsSpeaking(false);
      setSpeakingMessageId(null);
    };

    utterance.onerror = (event) => {
      console.error('Speech synthesis error:', event.error);
      setIsSpeaking(false);
      setSpeakingMessageId(null);
    };

    window.speechSynthesis.speak(utterance);
  };

  const toggleAutoSpeak = () => {
    const newValue = !autoSpeak;
    setAutoSpeak(newValue);
    if (!newValue) {
      stopSpeaking();
    }
  };

  
 const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  if ((!input.trim() && !selectedImage) || loading) return;

  if (isRecording) {
    recognitionRef.current?.stop();
  }

  stopSpeaking();
  setShowEmojiPicker(false);

  const userMsg = {
    role: 'user' as const,
    content: input || 'Sending image...',
    image: selectedImage || undefined,
  };

  setMessages((prev) => [...prev, userMsg]);
  setInput('');
  setSelectedImage(null);
  setLoading(true);
  setWhatsappLink('');

  try {
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    if (!supabaseUrl) {
      throw new Error('NEXT_PUBLIC_SUPABASE_URL is not configured');
    }

    console.log('[AI Chat] Calling Edge Function with gemini-2.5-flash...');

    const res = await fetch(`${supabaseUrl}/functions/v1/ai-chat`, {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        messages: [...messages, userMsg],
        image: selectedImage,
      }),
    });

    if (!res.ok) {
      const errorText = await res.text();
      console.error('[AI Chat] Edge Function error:', res.status, errorText);
      throw new Error(`HTTP ${res.status}: ${errorText}`);
    }

    const reader = res.body?.getReader();
    const decoder = new TextDecoder();
    
    if (!reader) {
      throw new Error('No response body');
    }

    let aiResponse = '';
    const newAiMsg = { role: 'ai' as const, content: '' };
    setMessages((prev) => [...prev, newAiMsg]);

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      const chunk = decoder.decode(value);
      const lines = chunk.split('\n');

      for (const line of lines) {
        if (line.startsWith('data: ')) {
          const data = line.slice(6);
          if (data === '[DONE]') continue;

          try {
            const parsed = JSON.parse(data);
            const text = parsed.candidates?.[0]?.content?.parts?.[0]?.text || '';
            if (text) {
              aiResponse += text;
              setMessages((prev) => {
                const updated = [...prev];
                updated[updated.length - 1] = { ...updated[updated.length - 1], content: aiResponse };
                return updated;
              });
            }
          } catch (e) {
            // Ignore parse errors
          }
        }
      }
    }

    setWhatsappLink(OFFICIAL_WHATSAPP_LINK);

    if (autoSpeak && ttsSupported && aiResponse) {
      setTimeout(() => {
        speakText(aiResponse, messages.length + 1);
      }, 300);
    }

  } catch (err: any) {
    console.error('[AI Chat] Error:', err);
    const errorMsg = `Maaf, AI sedang tidak tersedia. Error: ${err.message}. Silakan hubungi kami langsung via WhatsApp.`;
    setMessages((prev) => [...prev, { role: 'ai', content: errorMsg }]);
    setWhatsappLink(OFFICIAL_WHATSAPP_LINK);
  } finally {
    setLoading(false);
  }
};

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, [messages]);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${Math.min(
        textareaRef.current.scrollHeight,
        150
      )}px`;
    }
  }, [input]);

  const suggestedPrompts = [
    "My phone won't turn on after water exposure",
    'My laptop overheats and shuts down automatically',
    'Wi-Fi connects but no internet access',
  ];

  return (
    <div className="flex flex-col h-[600px] bg-white dark:bg-black text-[#0f1419] dark:text-[#e7e9ea] font-sans">
      <input
        type="file"
        ref={galleryInputRef}
        onChange={handleImageSelect}
        accept="image/*"
        className="hidden"
      />
      <input
        type="file"
        ref={cameraInputRef}
        onChange={handleImageSelect}
        accept="image/*"
        capture="environment"
        className="hidden"
      />

      {ttsSupported && (
        <div className="px-4 py-2 bg-[#f7f9fa] dark:bg-[#16181c] border-b border-[#eff3f4] dark:border-[#2f3336] flex items-center justify-between">
          <div className="flex items-center gap-2">
            {isSpeaking ? (
              <div className="flex items-center gap-1.5">
                <div className="relative flex items-center justify-center">
                  <span className="absolute inline-flex h-2 w-2 rounded-full bg-[#1d9bf0] opacity-75 animate-ping"></span>
                  <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[#1d9bf0]"></span>
                </div>
                <span className="text-[12px] font-medium text-[#1d9bf0]">
                  AI is speaking...
                </span>
              </div>
            ) : (
              <div className="flex items-center gap-1.5">
                <Volume2 className="w-3.5 h-3.5 text-[#536471] dark:text-[#71767b]"/>
                <span className="text-[12px] text-[#536471] dark:text-[#71767b]">
                  Voice output
                </span>
              </div>
            )}
          </div>
          
          <div className="flex items-center gap-2">
            {isSpeaking && (
              <button
                type="button"
                onClick={stopSpeaking}
                className="text-[11px] font-semibold text-red-500 hover:text-red-600 transition-colors"
              >
                Stop
              </button>
            )}
            <button
              type="button"
              onClick={toggleAutoSpeak}
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold transition-colors ${
                autoSpeak
                  ? 'bg-[#1d9bf0] text-white hover:bg-[#1a8cd8]'
                  : 'bg-[#eff3f4] dark:bg-[#2f3336] text-[#536471] dark:text-[#71767b] hover:bg-[#e7e9ea] dark:hover:bg-[#3f4346]'
              }`}
              title={autoSpeak ? 'Disable auto voice response' : 'Enable auto voice response'}
            >
              {autoSpeak ? (
                <>
                  <Volume2 className="w-3 h-3"/>
                  Auto
                </>
              ) : (
                <>
                  <VolumeX className="w-3 h-3"/>
                  Muted
                </>
              )}
            </button>
          </div>
        </div>
      )}

      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
        {messages.length === 0 && (
          <div className="flex flex-col items-center justify-center h-full text-center px-4 py-8">
            <h3 className="font-bold text-xl mb-2 text-[#0f1419] dark:text-[#e7e9ea]">
              Start a conversation
            </h3>
            <p className="text-[#536471] dark:text-[#71767b] text-[15px] max-w-xs mb-6">
              Describe your device issue and get instant diagnostic suggestions from RizBot.
            </p>

            <div className="w-full max-w-sm space-y-2">
              <p className="text-[13px] font-bold text-[#536471] dark:text-[#71767b] uppercase tracking-wider mb-3">
                Suggested questions
              </p>
              {suggestedPrompts.map((text, idx) => (
                <button
                  key={idx}
                  onClick={() => setInput(text)}
                  className="w-full text-left bg-[#eff3f4] dark:bg-[#202327] hover:bg-[#e7e9ea] dark:hover:bg-[#2f3336] px-4 py-3 rounded-2xl text-[15px] text-[#0f1419] dark:text-[#e7e9ea] transition-colors border border-transparent hover:border-[#1d9bf0]/50"
                >
                  {text}
                </button>
              ))}
            </div>
          </div>
        )}

        {messages.map((msg, i) => (
          <div
            key={i}
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[75%] px-4 py-2.5 text-[15px] leading-relaxed relative group ${
                msg.role === 'user'
                  ? 'bg-[#1d9bf0] text-white rounded-2xl rounded-br-sm'
                  : 'bg-[#eff3f4] dark:bg-[#2f3336] text-[#0f1419] dark:text-[#e7e9ea] rounded-2xl rounded-bl-sm'
              } ${speakingMessageId === i ? 'ring-2 ring-[#1d9bf0] ring-offset-2 dark:ring-offset-black' : ''}`}
            >
              {msg.image && (
                <img
                  src={msg.image}
                  alt="Attached"
                  className="max-w-full rounded-lg mb-2 cursor-pointer hover:opacity-90"
                  onClick={() => window.open(msg.image, '_blank')}
                />
              )}
              <p className="whitespace-pre-wrap break-words">{msg.content}</p>
              <div className="flex items-center justify-between mt-1 gap-2">
                <p
                  className={`text-[11px] ${
                    msg.role === 'user'
                      ? 'text-white/70'
                      : 'text-[#536471] dark:text-[#71767b]'
                  }`}
                >
                  {new Date().toLocaleTimeString([], {
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </p>

                {msg.role === 'ai' && ttsSupported && (
                  <button
                    type="button"
                    onClick={() => {
                      if (speakingMessageId === i) {
                        stopSpeaking();
                      } else {
                        speakText(msg.content, i);
                      }
                    }}
                    className={`p-1 rounded-full transition-all opacity-0 group-hover:opacity-100 ${
                      speakingMessageId === i
                        ? 'opacity-100 bg-[#1d9bf0] text-white'
                        : 'text-[#536471] dark:text-[#71767b] hover:bg-[#1d9bf0]/10 hover:text-[#1d9bf0]'
                    }`}
                    title={speakingMessageId === i ? 'Stop speaking' : 'Read aloud'}
                    aria-label={speakingMessageId === i ? 'Stop speaking' : 'Read aloud'}
                  >
                    {speakingMessageId === i ? (
                      <Square className="w-3 h-3 fill-current"/>
                    ) : (
                      <Volume2 className="w-3 h-3"/>
                    )}
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex justify-start">
            <div className="bg-[#eff3f4] dark:bg-[#2f3336] rounded-2xl rounded-bl-sm px-4 py-3 flex items-center gap-2">
              <Loader2 className="w-4 h-4 animate-spin text-[#1d9bf0]"/>
              <span className="text-[15px] text-[#536471] dark:text-[#71767b]">
                RizBot is typing...
              </span>
            </div>
          </div>
        )}

        <div ref={messagesEndRef}/>
      </div>

      {selectedImage && (
        <div className="px-4 py-2 bg-[#eff3f4] dark:bg-[#2f3336] border-t border-[#eff3f4] dark:border-[#2f3336]">
          <div className="relative inline-block">
            <img
              src={selectedImage}
              alt="Preview"
              className="max-h-32 rounded-lg object-cover"
            />
            <button
              type="button"
              onClick={removeSelectedImage}
              className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600 transition-colors"
            >
              <X className="w-4 h-4"/>
            </button>
          </div>
        </div>
      )}

      {isRecording && (
        <div className="px-4 py-2 bg-red-500/10 dark:bg-red-500/20 border-t border-red-500/30 flex items-center gap-2">
          <div className="relative flex items-center justify-center">
            <span className="absolute inline-flex h-3 w-3 rounded-full bg-red-500 opacity-75 animate-ping"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
          </div>
          <span className="text-[13px] font-medium text-red-600 dark:text-red-400">
            Listening... speak now
          </span>
          <button
            type="button"
            onClick={() => recognitionRef.current?.stop()}
            className="ml-auto text-[12px] font-semibold text-red-600 dark:text-red-400 hover:underline"
          >
            Stop
          </button>
        </div>
      )}

      {showEmojiPicker && (
        <div 
          ref={emojiPickerRef}
          className="absolute bottom-[140px] left-1/2 transform -translate-x-1/2 z-50 shadow-2xl rounded-2xl overflow-hidden"
          style={{ 
            maxWidth: '95vw',
            width: '350px'
          }}
        >
          <EmojiPicker
            onEmojiClick={handleEmojiClick}
            theme={isDarkMode ? Theme.DARK : Theme.LIGHT}
            skinTonesDisabled={false}
            searchDisabled={false}
            emojiStyle={EmojiStyle.APPLE}
            width={350}
            height={450}
            previewConfig={{
              showPreview: true,
            }}
            reactionsDefaultOpen={false}
            lazyLoadEmojis={true}
          />
        </div>
      )}

      <div className="border-t border-[#eff3f4] dark:border-[#2f3336] p-3 bg-white dark:bg-black">
        <form onSubmit={handleSubmit}>
          <div
            className={`border rounded-2xl p-2 transition-colors ${
              isRecording
                ? 'border-red-500 bg-red-500/5'
                : 'border-[#eff3f4] dark:border-[#2f3336] focus-within:border-[#1d9bf0]'
            }`}
          >
            <textarea
              ref={textareaRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={
                isRecording
                  ? 'Listening... speak clearly'
                  : 'Start a new message'
              }
              className="w-full bg-transparent py-2 px-2 resize-none focus:outline-none text-[15px] min-h-[24px] max-h-[150px] placeholder:text-[#536471] dark:placeholder:text-[#71767b] text-[#0f1419] dark:text-[#e7e9ea] leading-relaxed"
              rows={1}
              disabled={loading}
            />

            <div className="flex items-center justify-between pt-2 border-t border-[#eff3f4] dark:border-[#2f3336] mt-2">
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={handleGalleryClick}
                  className="p-2 text-[#1d9bf0] hover:bg-[#1d9bf0]/10 rounded-full transition-colors"
                  aria-label="Choose from gallery"
                  title="Choose from gallery"
                >
                  <ImageIcon className="w-5 h-5"/>
                </button>
                <button
                  type="button"
                  onClick={handleCameraClick}
                  className="p-2 text-[#1d9bf0] hover:bg-[#1d9bf0]/10 rounded-full transition-colors"
                  aria-label="Take photo"
                  title="Take photo"
                >
                  <Camera className="w-5 h-5"/>
                </button>

                <button
                  type="button"
                  onClick={handleMicClick}
                  disabled={!speechSupported}
                  className={`p-2 rounded-full transition-colors relative ${
                    isRecording
                      ? 'bg-red-500 text-white hover:bg-red-600 animate-pulse'
                      : micPermission === 'denied'
                      ? 'text-red-500 hover:bg-red-500/10'
                      : !speechSupported
                      ? 'text-[#536471] dark:text-[#71767b] cursor-not-allowed'
                      : 'text-[#1d9bf0] hover:bg-[#1d9bf0]/10'
                  }`}
                  aria-label={isRecording ? 'Stop recording' : 'Voice input'}
                  title={
                    !speechSupported
                      ? 'Speech not supported'
                      : isRecording
                      ? 'Stop recording'
                      : 'Voice input'
                  }
                >
                  {isRecording ? (
                    <Square className="w-5 h-5 fill-current"/>
                  ) : micPermission === 'denied' ? (
                    <MicOff className="w-5 h-5"/>
                  ) : (
                    <Mic className="w-5 h-5"/>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => setShowEmojiPicker(!showEmojiPicker)}
                  className={`p-2 rounded-full transition-colors ${
                    showEmojiPicker
                      ? 'bg-[#1d9bf0] text-white'
                      : 'text-[#1d9bf0] hover:bg-[#1d9bf0]/10'
                  }`}
                  aria-label="Emoji"
                  title="Emoji"
                >
                  <Smile className="w-5 h-5"/>
                </button>
              </div>

              <button
                type="submit"
                disabled={loading || (!input.trim() && !selectedImage)}
                className="bg-[#1d9bf0] hover:bg-[#1a8cd8] disabled:bg-[#1d9bf0]/50 disabled:cursor-not-allowed text-white rounded-full p-2 transition-colors flex-shrink-0"
                aria-label="Send message"
              >
                <Send className="w-4 h-4"/>
              </button>
            </div>
          </div>

          <p className="text-[11px] text-[#536471] dark:text-[#71767b] mt-2 px-2">
            Press Enter to send · Shift + Enter for new line
            {!speechSupported && (
              <span className="block text-red-500 mt-1">
                ⚠ Voice input not supported in this browser
              </span>
            )}
            {!ttsSupported && (
              <span className="block text-red-500 mt-1">
                ⚠ Voice output not supported in this browser
              </span>
            )}
          </p>
        </form>
      </div>
    </div>
  );
}