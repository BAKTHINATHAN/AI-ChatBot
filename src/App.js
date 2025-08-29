import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, RefreshCw, Loader, Sparkles, MessageCircle, Zap, Heart, Star, Brain, Cpu } from 'lucide-react';
import './App.css';
const AIChatbot = () => {
  const [messages, setMessages] = useState([
    { id: 1, text: "Hello! I'm your AI assistant. How can I help you today?", sender: 'bot' }
  ]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [showWelcomeAnimation, setShowWelcomeAnimation] = useState(true);
  const [showThankAnimation, setShowThankAnimation] = useState(false);

  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    // Hide welcome animation after 4 seconds
    const timer = setTimeout(() => {
      setShowWelcomeAnimation(false);
    }, 4000);
    return () => clearTimeout(timer);
  }, []);

  // Using Multiple Free APIs with fallback
  const callFreeAI = async (userMessage) => {
    try {
      // Try Method 1: OpenAI-compatible free API (no auth required)
      try {
        const response1 = await fetch('https://api.deepinfra.com/v1/openai/chat/completions', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            model: 'microsoft/WizardLM-2-7B',
            messages: [
              { role: 'system', content: 'You are a helpful AI assistant.' },
              { role: 'user', content: userMessage }
            ],
            max_tokens: 150,
            temperature: 0.7
          })
        });

        if (response1.ok) {
          const data1 = await response1.json();
          if (data1.choices && data1.choices[0]?.message?.content) {
            return data1.choices[0].message.content.trim();
          }
        }
      } catch (e) {
        console.log('DeepInfra API failed, trying next...');
      }

      // Try Method 2: Another free API
      try {
        const response2 = await fetch('https://api.together.xyz/v1/chat/completions', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            model: 'meta-llama/Llama-2-7b-chat-hf',
            messages: [
              { role: 'system', content: 'You are a helpful assistant.' },
              { role: 'user', content: userMessage }
            ],
            max_tokens: 150,
            temperature: 0.7
          })
        });

        if (response2.ok) {
          const data2 = await response2.json();
          if (data2.choices && data2.choices[0]?.message?.content) {
            return data2.choices[0].message.content.trim();
          }
        }
      } catch (e) {
        console.log('Together API failed, trying local processing...');
      }

      // Method 3: Smart local responses (as backup)
      return generateSmartResponse(userMessage);
      
    } catch (error) {
      console.error('All APIs failed:', error);
      return generateSmartResponse(userMessage);
    }
  };

  const generateSmartResponse = (userMessage) => {
    const lowerInput = userMessage.toLowerCase().trim();
    
    // Greetings
    if (lowerInput.match(/^(hello|hi|hey|good morning|good afternoon|good evening)$/)) {
      const greetings = [
        "Hello! Great to meet you. What can I help you with today?",
        "Hi there! I'm ready to assist you. What's on your mind?",
        "Hey! Nice to chat with you. How can I help?",
        "Hello! I'm here and ready to help with whatever you need."
      ];
      return greetings[Math.floor(Math.random() * greetings.length)];
    }
    
    // Questions about the AI
    if (lowerInput.includes('what are you') || lowerInput.includes('who are you') || lowerInput.includes('what is your name')) {
      return "I'm an AI assistant designed to help answer questions, provide information, and have meaningful conversations. I'm here to assist you with whatever you need!";
    }
    
    // How are you
    if (lowerInput.includes('how are you')) {
      return "I'm doing great, thank you for asking! I'm here and ready to help you with any questions or tasks you have. How are you doing?";
    }
    
    // Capabilities
    if (lowerInput.includes('what can you do') || lowerInput.includes('help me with')) {
      return "I can help you with a wide variety of tasks! I can answer questions, explain concepts, help with problem-solving, provide information on many topics, assist with writing, and have engaging conversations. What would you like to explore?";
    }
    
    // Math calculations
    if (lowerInput.match(/\d+\s*[\+\-\*\/]\s*\d+/) || lowerInput.includes('calculate')) {
      try {
        const mathExpression = userMessage.match(/[\d+\-*/().\s]+/g)?.[0];
        if (mathExpression) {
          const result = Function('"use strict"; return (' + mathExpression + ')')();
          return `The answer is: ${result}`;
        }
      } catch {
        return "I'd be happy to help with calculations! Try asking something like 'what is 15 + 25?' or '10 * 7'.";
      }
    }
    
    // Time and date
    if (lowerInput.includes('time')) {
      return `The current time is ${new Date().toLocaleTimeString()}. Is there anything else I can help you with?`;
    }
    
    if (lowerInput.includes('date') || lowerInput.includes('today')) {
      return `Today is ${new Date().toLocaleDateString('en-US', { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
      })}. How can I assist you further?`;
    }
    
    // Programming/coding
    if (lowerInput.includes('code') || lowerInput.includes('programming') || lowerInput.includes('javascript') || lowerInput.includes('python')) {
      return "I'd love to help with programming! I can assist with code explanations, debugging, best practices, and learning concepts. What programming topic or language would you like help with?";
    }
    
    // Technology
    if (lowerInput.includes('ai') || lowerInput.includes('artificial intelligence') || lowerInput.includes('machine learning')) {
      return "Artificial Intelligence is a fascinating field! AI involves creating systems that can perform tasks that typically require human intelligence, like understanding language, recognizing patterns, and solving problems. What aspect of AI interests you most?";
    }
    
    // Jokes
    if (lowerInput.includes('joke') || lowerInput.includes('funny')) {
      const jokes = [
        "Why don't scientists trust atoms? Because they make up everything! 😄",
        "What do you call a fake noodle? An impasta! 🍝",
        "Why did the scarecrow win an award? He was outstanding in his field! 🌾",
        "What do you call a bear with no teeth? A gummy bear! 🐻",
        "Why don't eggs tell jokes? They'd crack each other up! 🥚"
      ];
      return jokes[Math.floor(Math.random() * jokes.length)];
    }
    
    // Gratitude
    if (lowerInput.includes('thank you') || lowerInput.includes('thanks')) {
      return "You're very welcome! I'm happy I could help. Is there anything else you'd like to know or discuss?";
    }
    
    // Goodbye
    if (lowerInput.includes('bye') || lowerInput.includes('goodbye') || lowerInput.includes('see you')) {
      return "Goodbye! It was great chatting with you. Feel free to come back anytime you need assistance. Have a wonderful day!";
    }
    
    // Weather (can't provide real data)
    if (lowerInput.includes('weather')) {
      return "I can't check live weather data, but I'd recommend checking a reliable weather app or website like Weather.com for current conditions in your area. Is there anything else I can help you with?";
    }
    
    // Default intelligent responses based on message length and content
    if (userMessage.length < 5) {
      return "Could you tell me a bit more? I'm here to help with any questions or topics you'd like to discuss!";
    }
    
    if (lowerInput.includes('?')) {
      return `That's a thoughtful question about "${userMessage.replace('?', '')}". While I may not have all the specific details, I'm happy to explore this topic with you! Could you provide a bit more context about what you're looking for?`;
    }
    
    // Contextual responses for statements
    const contextualResponses = [
      `That's interesting! You mentioned "${userMessage}". I'd love to learn more about your thoughts on this topic. What aspects are most important to you?`,
      `I see you're talking about "${userMessage}". This sounds like something worth exploring further. What would you like to know more about?`,
      `Thanks for sharing that about "${userMessage}". I'm here to help however I can. What specific information or assistance would be most helpful?`,
      `Interesting point about "${userMessage}"! I'm ready to dive deeper into this topic with you. What questions do you have?`,
      `I appreciate you bringing up "${userMessage}". There's definitely a lot we could discuss about this. What angle interests you most?`
    ];
    
    return contextualResponses[Math.floor(Math.random() * contextualResponses.length)];
  };

  const typewriterEffect = (text, callback) => {
    if (!text || text.length === 0) {
      // If no text, add the message immediately
      const botMessage = {
        id: Date.now() + 1,
        text: "Sorry, I didn't receive a proper response. Please try again.",
        sender: 'bot'
      };
      setMessages(prev => [...prev, botMessage]);
      setIsTyping(false);
      return;
    }

    setIsTyping(true);
    let i = 0;
    const speed = 20; // Slightly faster typing
    const tempMessage = { id: Date.now() + 1, text: '', sender: 'bot' };
    
    setMessages(prev => [...prev, tempMessage]);
    
    const typeWriter = () => {
      if (i < text.length) {
        setMessages(prev => 
          prev.map(msg => 
            msg.id === tempMessage.id 
              ? { ...msg, text: text.substring(0, i + 1) }
              : msg
          )
        );
        i++;
        setTimeout(typeWriter, speed);
      } else {
        setIsTyping(false);
        if (callback) callback();
      }
    };
    
    // Add a small delay before starting to type
    setTimeout(typeWriter, 100);
  };

  const handleSendMessage = async () => {
    if (!inputText.trim()) return;

    const userMessage = {
      id: Date.now(),
      text: inputText,
      sender: 'user'
    };

    // Check for thank you message
    const lowerInput = inputText.toLowerCase().trim();
    const isThankYou = lowerInput.includes('thank you') || lowerInput.includes('thanks');

    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setIsLoading(true);

    try {
      const aiResponse = await callFreeAI(inputText);
      setIsLoading(false);
      
      // Show thank animation if user thanked
      if (isThankYou) {
        setShowThankAnimation(true);
        setTimeout(() => setShowThankAnimation(false), 3000);
      }
      
      // Ensure we have a valid response
      if (aiResponse && aiResponse.trim().length > 0) {
        typewriterEffect(aiResponse.trim());
      } else {
        // Fallback if no response
        const fallbackMessage = {
          id: Date.now() + 1,
          text: "I'm sorry, I couldn't generate a proper response. Please try asking again.",
          sender: 'bot'
        };
        setMessages(prev => [...prev, fallbackMessage]);
      }
    } catch (error) {
      setIsLoading(false);
      console.error('Error in handleSendMessage:', error);
      const errorMessage = {
        id: Date.now() + 1,
        text: "Sorry, I encountered an error. Please try again.",
        sender: 'bot'
      };
      setMessages(prev => [...prev, errorMessage]);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const clearChat = () => {
    setMessages([
      { id: 1, text: "Hello! I'm your AI assistant. How can I help you today?", sender: 'bot' }
    ]);
  };

  const FloatingParticles = () => (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {[...Array(8)].map((_, i) => (
        <div
          key={i}
          className="absolute w-2 h-2 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full opacity-30 animate-float"
          style={{
            left: `${Math.random() * 100}%`,
            animationDelay: `${i * 0.5}s`,
            animationDuration: `${3 + Math.random() * 2}s`
          }}
        />
      ))}
    </div>
  );

  const WelcomeAnimation = () => (
    <div className={`fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 transition-opacity duration-1000 ${showWelcomeAnimation ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
      <div className="text-center relative">
        <div className="absolute inset-0 -m-20">
          {[...Array(12)].map((_, i) => (
            <div
              key={i}
              className="absolute w-4 h-4 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full animate-orbit"
              style={{
                left: '50%',
                top: '50%',
                transformOrigin: `${60 + i * 20}px 0px`,
                animationDelay: `${i * 0.3}s`,
                animationDuration: `${4 + i * 0.2}s`
              }}
            />
          ))}
        </div>
        
        <div className="relative z-10">
          <div className="mb-8 animate-scale-up">
            <div className="w-24 h-24 mx-auto bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-full flex items-center justify-center animate-pulse-rainbow shadow-2xl">
              <Bot className="w-12 h-12 text-white animate-bounce-slow" />
            </div>
          </div>
          
          <h1 className="text-5xl font-bold text-transparent bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text animate-gradient-text mb-4">
            Welcome to AI Chat
          </h1>
          
          <p className="text-xl text-blue-200 animate-fade-in-up mb-8" style={{ animationDelay: '1s' }}>
            Your intelligent assistant is ready to help!
          </p>
          
          <div className="flex justify-center space-x-4 animate-fade-in-up" style={{ animationDelay: '1.5s' }}>
            {[Sparkles, Star, Zap].map((Icon, i) => (
              <div key={i} className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center animate-bounce-gentle" style={{ animationDelay: `${2 + i * 0.2}s` }}>
                <Icon className="w-6 h-6 text-blue-300" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const ThankAnimation = () => (
    <div className={`fixed inset-0 z-40 flex items-center justify-center bg-black/50 backdrop-blur-sm transition-all duration-500 ${showThankAnimation ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
      <div className="text-center relative">
        <div className="absolute inset-0 -m-32">
          {[...Array(20)].map((_, i) => (
            <Heart
              key={i}
              className="absolute w-6 h-6 text-pink-400 animate-heart-explosion"
              style={{
                left: '50%',
                top: '50%',
                animationDelay: `${i * 0.1}s`,
                transform: `rotate(${i * 18}deg) translateY(-${100 + Math.random() * 100}px)`,
              }}
            />
          ))}
        </div>
        
        <div className="relative z-10 bg-white/20 backdrop-blur-lg rounded-3xl p-12 border border-white/30 animate-scale-bounce">
          <div className="w-16 h-16 mx-auto bg-gradient-to-r from-pink-500 to-red-500 rounded-full flex items-center justify-center mb-6 animate-pulse-love">
            <Heart className="w-8 h-8 text-white" />
          </div>
          
          <h2 className="text-3xl font-bold text-white mb-4 animate-text-glow">
            You're Welcome! 💝
          </h2>
          
          <p className="text-lg text-blue-200">
            Happy to help anytime!
          </p>
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex flex-col h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 relative overflow-hidden">
      <WelcomeAnimation />
      <ThankAnimation />
      <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 via-purple-600/10 to-pink-600/10 animate-gradient-shift"></div>
      <FloatingParticles />
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-0 -left-4 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl animate-blob"></div>
        <div className="absolute top-0 -right-4 w-72 h-72 bg-yellow-500 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-20 w-72 h-72 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-4000"></div>
      </div>

      <div className="backdrop-blur-lg bg-white/10 border-b border-white/20 shadow-2xl relative z-10">
        <div className="max-w-4xl mx-auto px-4 py-6 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="relative">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-2xl flex items-center justify-center shadow-lg animate-pulse-glow">
                <Bot className="w-7 h-7 text-white animate-bounce-gentle" />
              </div>
              <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-400 rounded-full animate-ping"></div>
            </div>
            <div className="text-white">
              <h1 className="text-2xl font-bold bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent">
                AI Chatbot
              </h1>
              <p className="text-sm text-blue-200 flex items-center gap-1">
                <Zap className="w-3 h-3" />
                Free AI Assistant • Online
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <button
              onClick={clearChat}
              className="px-4 py-2 text-sm bg-white/10 hover:bg-white/20 text-white rounded-xl transition-all duration-300 flex items-center space-x-2 backdrop-blur-sm border border-white/20 hover:scale-105"
            >
              <RefreshCw className="w-4 h-4" />
              <span>Clear</span>
            </button>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-hidden relative z-10">
        <div className="h-full max-w-4xl mx-auto px-4 py-6 overflow-y-auto scrollbar-hide">
          <div className="space-y-6">
            {messages.map((message, index) => (
              <div
                key={message.id}
                className={`flex items-start space-x-4 animate-slide-up ${
                  message.sender === 'user' ? 'flex-row-reverse space-x-reverse' : ''
                }`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div
                  className={`w-10 h-10 rounded-2xl flex items-center justify-center shadow-lg ${
                    message.sender === 'user'
                      ? 'bg-gradient-to-r from-green-500 to-emerald-500 animate-pulse-gentle'
                      : 'bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 animate-gradient-xy'
                  }`}
                >
                  {message.sender === 'user' ? (
                    <User className="w-5 h-5 text-white" />
                  ) : (
                    <Bot className="w-5 h-5 text-white" />
                  )}
                </div>
                <div
                  className={`max-w-xs lg:max-w-md px-5 py-4 rounded-2xl backdrop-blur-sm transition-all duration-300 hover:scale-[1.02] ${
                    message.sender === 'user'
                      ? 'bg-gradient-to-r from-green-500/90 to-emerald-500/90 text-white shadow-xl border border-green-400/30'
                      : 'bg-white/90 text-gray-800 shadow-xl border border-white/40 hover:bg-white/95'
                  }`}
                >
                  <p className="text-sm leading-relaxed whitespace-pre-wrap">
                    {message.text}
                    {message.sender === 'bot' && isTyping && message.id === messages[messages.length - 1]?.id && (
                      <span className="inline-block w-2 h-5 bg-blue-500 ml-1 animate-blink"></span>
                    )}
                  </p>
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>
        </div>
      </div>

      <div className="backdrop-blur-lg bg-white/10 border-t border-white/20 px-4 py-6 relative z-10">
        <div className="max-w-4xl mx-auto">
          <div className="flex space-x-4">
            <div className="flex-1 relative">
              <textarea
                ref={inputRef}
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Type your message here... ✨"
                className="w-full px-6 py-4 pr-12 bg-white/90 backdrop-blur-sm border border-white/30 rounded-2xl focus:ring-2 focus:ring-blue-400/50 focus:border-transparent resize-none transition-all duration-300 hover:bg-white/95 focus:bg-white text-gray-800 placeholder-gray-500 shadow-xl"
                rows="1"
                style={{ minHeight: '56px', maxHeight: '120px' }}
                disabled={isLoading}
              />
              {inputText && (
                <div className="absolute right-4 bottom-4">
                  <MessageCircle className="w-5 h-5 text-blue-500 animate-pulse" />
                </div>
              )}
            </div>
            <button
              onClick={handleSendMessage}
              disabled={!inputText.trim() || isLoading}
              className="px-8 py-4 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 text-white rounded-2xl hover:from-blue-600 hover:via-purple-600 hover:to-pink-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 flex items-center space-x-3 shadow-xl hover:scale-105 hover:shadow-2xl backdrop-blur-sm border border-white/20"
            >
              <Send className="w-5 h-5" />
              <span className="hidden sm:inline font-medium">Send</span>
            </button>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          33% { transform: translateY(-10px) rotate(120deg); }
          66% { transform: translateY(10px) rotate(240deg); }
        }
        
        @keyframes blob {
          0% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
        
        @keyframes gradient-shift {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        
        @keyframes gradient-xy {
          0%, 100% { background-position: 0% 0%; }
          25% { background-position: 100% 0%; }
          50% { background-position: 100% 100%; }
          75% { background-position: 0% 100%; }
        }
        
        @keyframes pulse-glow {
          0%, 100% { box-shadow: 0 0 20px rgba(59, 130, 246, 0.5); }
          50% { box-shadow: 0 0 30px rgba(168, 85, 247, 0.7), 0 0 40px rgba(236, 72, 153, 0.3); }
        }
        
        @keyframes bounce-gentle {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-3px); }
        }
        
        @keyframes slide-up {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes blink {
          0%, 50% { opacity: 1; }
          51%, 100% { opacity: 0; }
        }
        
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        /* Welcome Animation Keyframes */
        @keyframes orbit {
          from { transform: rotate(0deg) translateX(60px) rotate(0deg); }
          to { transform: rotate(360deg) translateX(60px) rotate(-360deg); }
        }

        @keyframes scale-up {
          0% { transform: scale(0) rotate(180deg); opacity: 0; }
          50% { transform: scale(1.1) rotate(360deg); }
          100% { transform: scale(1) rotate(360deg); opacity: 1; }
        }

        @keyframes pulse-rainbow {
          0%, 100% { 
            box-shadow: 0 0 30px rgba(59, 130, 246, 0.6),
                        0 0 60px rgba(168, 85, 247, 0.4),
                        0 0 90px rgba(236, 72, 153, 0.3);
          }
          33% { 
            box-shadow: 0 0 30px rgba(168, 85, 247, 0.6),
                        0 0 60px rgba(236, 72, 153, 0.4),
                        0 0 90px rgba(59, 130, 246, 0.3);
          }
          66% { 
            box-shadow: 0 0 30px rgba(236, 72, 153, 0.6),
                        0 0 60px rgba(59, 130, 246, 0.4),
                        0 0 90px rgba(168, 85, 247, 0.3);
          }
        }

        @keyframes gradient-text {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }

        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }

        /* Thank You Animation Keyframes */
        @keyframes heart-explosion {
          0% { 
            opacity: 0; 
            transform: scale(0) translateY(0px); 
          }
          20% { 
            opacity: 1; 
            transform: scale(1.2) translateY(-20px); 
          }
          100% { 
            opacity: 0; 
            transform: scale(0.8) translateY(-100px) rotate(360deg); 
          }
        }

        @keyframes scale-bounce {
          0% { transform: scale(0.3) rotate(-10deg); }
          50% { transform: scale(1.05) rotate(5deg); }
          70% { transform: scale(0.9) rotate(-2deg); }
          100% { transform: scale(1) rotate(0deg); }
        }

        @keyframes pulse-love {
          0%, 100% { 
            transform: scale(1);
            box-shadow: 0 0 20px rgba(236, 72, 153, 0.6);
          }
          50% { 
            transform: scale(1.1);
            box-shadow: 0 0 30px rgba(236, 72, 153, 0.8),
                        0 0 60px rgba(236, 72, 153, 0.4);
          }
        }

        @keyframes text-glow {
          0%, 100% { 
            text-shadow: 0 0 20px rgba(255, 255, 255, 0.8);
          }
          50% { 
            text-shadow: 0 0 30px rgba(255, 255, 255, 1),
                         0 0 40px rgba(236, 72, 153, 0.5);
          }
        }
        
        .animate-float { animation: float 4s ease-in-out infinite; }
        .animate-blob { animation: blob 7s infinite; }
        .animate-gradient-shift { animation: gradient-shift 3s ease infinite; }
        .animate-gradient-xy { animation: gradient-xy 3s ease infinite; }
        .animate-pulse-glow { animation: pulse-glow 2s ease-in-out infinite; }
        .animate-bounce-gentle { animation: bounce-gentle 2s ease-in-out infinite; }
        .animate-slide-up { animation: slide-up 0.6s ease-out; }
        .animate-blink { animation: blink 1s infinite; }
        .animate-spin-slow { animation: spin-slow 3s linear infinite; }

        /* Welcome Animation Classes */
        .animate-orbit { animation: orbit linear infinite; }
        .animate-scale-up { animation: scale-up 1s ease-out; }
        .animate-pulse-rainbow { animation: pulse-rainbow 2s ease-in-out infinite; }
        .animate-gradient-text { 
          background-size: 200% 200%;
          animation: gradient-text 3s ease infinite;
        }
        .animate-fade-in-up { animation: fade-in-up 0.8s ease-out both; }
        .animate-bounce-slow { animation: bounce-slow 3s ease-in-out infinite; }

        /* Thank You Animation Classes */
        .animate-heart-explosion { animation: heart-explosion 2s ease-out; }
        .animate-scale-bounce { animation: scale-bounce 0.6s ease-out; }
        .animate-pulse-love { animation: pulse-love 1.5s ease-in-out infinite; }
        .animate-text-glow { animation: text-glow 2s ease-in-out infinite; }

        /* Hide scrollbar */
        .scrollbar-hide {
          -ms-overflow-style: none;  /* Internet Explorer 10+ */
          scrollbar-width: none;  /* Firefox */
        }
        .scrollbar-hide::-webkit-scrollbar { 
          display: none;  /* Safari and Chrome */
        }

        .animation-delay-200 { animation-delay: 200ms; }
        .animation-delay-400 { animation-delay: 400ms; }
        .animation-delay-2000 { animation-delay: 2s; }
        .animation-delay-4000 { animation-delay: 4s; }
      `}</style>
    </div>
  );
};

export default AIChatbot;