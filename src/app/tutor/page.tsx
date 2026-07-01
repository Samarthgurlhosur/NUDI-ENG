"use client";

import React, { useState, useEffect, useRef } from 'react';
import { Send, Bot, Sparkles, Mic } from 'lucide-react';
import { Button, cn } from '@/components/ui/Button';
import { useCurrentUserStore as useStore } from '@/store/useStore';
import { curriculumPool } from '@/data/curriculum';

interface Message {
  id: string;
  role: 'user' | 'ai';
  text: string;
  correction?: string;
  kannadaExplanation?: string;
}

export default function TutorPage() {
  const { mistakes } = useStore();
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [mounted, setMounted] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    setMounted(true);
    // Generate a personalized greeting based on mistakes
    const weakItems = Object.values(mistakes).filter(m => m.masteryPercentage < 50);
    
    let greeting = "Hello! I am your AI English tutor. We can practice speaking right now. Just tap the mic!";
    
    if (weakItems.length > 0) {
      const worstId = weakItems.sort((a,b) => a.masteryPercentage - b.masteryPercentage)[0].questionId;
      const question = curriculumPool.find(q => q.id === worstId);
      if (question) {
        greeting = `Hello! I noticed you were struggling a bit with ${question.tags[0].replace('-', ' ')}. Tap the mic and let's practice speaking!`;
      }
    }

    setMessages([
      {
        id: '1',
        role: 'ai',
        text: greeting,
      }
    ]);

    // Init Speech API
    if (typeof window !== 'undefined') {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      if (SpeechRecognition) {
        recognitionRef.current = new SpeechRecognition();
        recognitionRef.current.continuous = false;
        recognitionRef.current.interimResults = true;
        recognitionRef.current.lang = 'en-US';

        recognitionRef.current.onresult = (event: any) => {
          let currentTranscript = '';
          for (let i = event.resultIndex; i < event.results.length; ++i) {
            currentTranscript += event.results[i][0].transcript;
          }
          setInput(currentTranscript);
        };

        recognitionRef.current.onend = () => {
          setIsRecording(false);
        };
      }
    }
  }, [mistakes]);

  if (!mounted) return null;

  const startRecording = () => {
    if (recognitionRef.current) {
      setInput('');
      recognitionRef.current.start();
      setIsRecording(true);
    }
  };

  const stopRecording = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
      setIsRecording(false);
    }
  };

  const handleSend = () => {
    if (!input.trim()) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      text: input
    };
    
    setMessages(prev => [...prev, userMsg]);
    setInput('');

    // Mock AI response with correction
    setTimeout(() => {
      let aiMsg: Message;
      if (userMsg.text.toLowerCase().includes("go") || userMsg.text.toLowerCase().includes("am")) {
        aiMsg = {
          id: (Date.now() + 1).toString(),
          role: 'ai',
          text: "I am going to college.",
          correction: "Try saying: I am going to college.",
          kannadaExplanation: "Present continuous tense ಬಳಸುವಾಗ verb ಗೆ 'ing' ಸೇರಿಸಬೇಕು."
        };
      } else {
        aiMsg = {
          id: (Date.now() + 1).toString(),
          role: 'ai',
          text: "That's great! Feel free to ask me any grammar questions.",
        };
      }
      setMessages(prev => [...prev, aiMsg]);
    }, 1000);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-140px)] w-full max-w-2xl mx-auto">
      <div className="text-center mb-4 flex flex-col items-center">
        <div className="bg-purple-100 text-purple-600 p-2 rounded-full mb-2">
          <Sparkles size={24} />
        </div>
        <h1 className="text-2xl font-extrabold text-gray-800">Voice Conversation</h1>
        <p className="text-gray-500 font-medium text-sm">Practice realistic scenarios</p>
      </div>

      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto bg-white rounded-3xl border-2 border-gray-200 shadow-button p-4 space-y-4">
        {messages.map(msg => (
          <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            
            {msg.role === 'ai' && (
              <div className="w-8 h-8 rounded-full bg-purple-100 border-2 border-purple-200 flex items-center justify-center mr-2 flex-shrink-0 mt-1">
                <Bot size={18} className="text-purple-500" />
              </div>
            )}
            
            <div className={`max-w-[75%] flex flex-col space-y-2`}>
              <div 
                className={`p-3 rounded-2xl ${
                  msg.role === 'user' 
                    ? 'bg-[var(--color-secondary)] text-white rounded-tr-none' 
                    : 'bg-gray-100 text-gray-800 rounded-tl-none border-2 border-gray-200'
                }`}
              >
                {msg.role === 'ai' && msg.correction ? (
                  <span className="font-semibold text-purple-600">{msg.correction}</span>
                ) : (
                  <span>{msg.text}</span>
                )}
              </div>
              
              {/* Correction Explanation */}
              {msg.kannadaExplanation && (
                <div className="bg-yellow-50 border-2 border-yellow-200 rounded-xl p-3 text-sm text-gray-700">
                  <span className="font-bold text-yellow-600 block mb-1">💡 Explanation:</span>
                  {msg.kannadaExplanation}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Input Area */}
      <div className="mt-4 flex space-x-2 relative">
        <input 
          type="text" 
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          placeholder={isRecording ? "Listening..." : "Type or speak your message..."}
          className="flex-1 rounded-2xl border-2 border-gray-200 p-4 focus:outline-none focus:border-[var(--color-secondary)] transition-colors pr-12"
        />
        
        {/* Mic Button overlapping input */}
        <button 
          onPointerDown={startRecording}
          onPointerUp={stopRecording}
          onPointerLeave={stopRecording}
          className={cn(
            "absolute right-16 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full flex items-center justify-center transition-colors",
            isRecording ? "bg-red-500 text-white animate-pulse" : "bg-gray-100 text-gray-500 hover:bg-blue-100 hover:text-blue-500"
          )}
        >
          <Mic size={20} />
        </button>

        <Button onClick={handleSend} variant="secondary" className="px-4">
          <Send size={24} />
        </Button>
      </div>
    </div>
  );
}
