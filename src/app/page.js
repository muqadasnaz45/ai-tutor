"use client";
import { useState } from 'react';
import { Send, GraduationCap, BookOpen, Layout, CheckCircle, Award } from 'lucide-react';

export default function Home() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    { role: 'assistant', content: 'Hi Muqadas! I am your AI Tutor. Click "My Modules" to see your courses or ask me a question here!' }
  ]);

  const handleSend = () => {
    if (!input.trim()) return;
    
    const userMsg = { role: 'user', content: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    
    let aiResponse = "That's interesting! Let's dive deeper into that topic.";
    const lowerInput = input.toLowerCase();
    
    if (lowerInput.includes("hi") || lowerInput.includes("hello")) {
      aiResponse = "Hello Muqadas! Ready to continue your Internee.pk modules?";
    } else if (lowerInput.includes("ok") || lowerInput.includes("sure")) {
      aiResponse = "Great! Should we look at Next.js Server Components or Tailwind CSS styling?";
    } else if (lowerInput.includes("next.js")) {
      aiResponse = "Next.js is a powerful framework! Remember to use 'use client' for interactive components.";
    }

    setTimeout(() => {
      setMessages(prev => [...prev, { role: 'assistant', content: aiResponse }]);
    }, 600);
  };

  return (
    <main className="min-h-screen bg-slate-100 flex font-sans">
      {/* Sidebar */}
      <div className="w-64 bg-indigo-900 text-white p-6 hidden md:flex flex-col gap-8">
        <div className="flex items-center gap-2 font-bold text-xl">
          <GraduationCap className="text-indigo-400" />
          <span>Internee.pk</span>
        </div>
        <nav className="space-y-4">
          <button onClick={() => setActiveTab('dashboard')} className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all ${activeTab === 'dashboard' ? 'bg-indigo-700 shadow-lg' : 'hover:bg-indigo-800'}`}><Layout size={18}/> Dashboard</button>
          <button onClick={() => setActiveTab('modules')} className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all ${activeTab === 'modules' ? 'bg-indigo-700 shadow-lg' : 'hover:bg-indigo-800'}`}><BookOpen size={18}/> My Modules</button>
          <button onClick={() => setActiveTab('progress')} className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all ${activeTab === 'progress' ? 'bg-indigo-700 shadow-lg' : 'hover:bg-indigo-800'}`}><CheckCircle size={18}/> My Progress</button>
        </nav>
      </div>

      {/* Main Area */}
      <div className="flex-1 flex flex-col h-screen">
        <header className="h-20 bg-white border-b flex items-center justify-between px-8">
          <div>
            <h2 className="text-sm font-bold text-indigo-600 uppercase tracking-widest">Task #1</h2>
            <p className="text-xl font-extrabold text-slate-800">AI Learning Assistant</p>
          </div>
          <div className="flex items-center gap-3 bg-slate-50 p-2 rounded-full border px-4">
            <div className="w-8 h-8 bg-indigo-600 rounded-full flex items-center justify-center text-white font-bold text-xs">MN</div>
            <span className="text-sm font-bold text-slate-700">Muqadas Naz</span>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-slate-50">
          {activeTab === 'dashboard' && (
            <div className="max-w-4xl mx-auto space-y-4">
              {messages.map((m, i) => (
                <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[80%] p-4 rounded-2xl shadow-sm border ${
                    m.role === 'user' 
                    ? 'bg-indigo-600 text-white border-indigo-500 rounded-tr-none' 
                    : 'bg-white text-slate-800 border-slate-200 rounded-tl-none'
                  }`}>
                    {m.content}
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'modules' && (
            <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-2xl border shadow-sm">
                <div className="w-10 h-10 bg-indigo-100 rounded-lg flex items-center justify-center text-indigo-600 mb-4"><BookOpen size={20}/></div>
                <h3 className="font-bold text-slate-800">React & Next.js</h3>
                <p className="text-sm text-slate-500 mt-1">Status: Active</p>
              </div>
              <div className="bg-white p-6 rounded-2xl border shadow-sm">
                <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center text-green-600 mb-4"><Award size={20}/></div>
                <h3 className="font-bold text-slate-800">Tailwind CSS Mastery</h3>
                <p className="text-sm text-slate-500 mt-1">Status: Completed</p>
              </div>
            </div>
          )}

          {activeTab === 'progress' && (
            <div className="max-w-4xl mx-auto bg-white p-10 rounded-3xl border shadow-sm text-center">
              <div className="inline-block p-4 bg-yellow-50 rounded-full mb-4">
                <Award size={40} className="text-yellow-600" />
              </div>
              <h3 className="text-2xl font-bold text-slate-800">Overall Progress</h3>
              <div className="mt-8 bg-slate-100 h-4 rounded-full overflow-hidden">
                <div className="bg-indigo-600 h-full w-[85%] transition-all duration-1000"></div>
              </div>
              <p className="mt-4 font-bold text-indigo-600">85% Complete</p>
            </div>
          )}
        </div>

        {activeTab === 'dashboard' && (
          <div className="p-6 bg-white border-t">
            <div className="max-w-4xl mx-auto flex gap-4">
              <input 
                value={input} 
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Ask your tutor anything..." 
                className="flex-1 border border-slate-200 bg-slate-50 p-4 rounded-2xl outline-none focus:ring-2 focus:ring-indigo-500 text-slate-800" 
              />
              <button onClick={handleSend} className="bg-indigo-600 text-white px-8 py-4 rounded-2xl font-bold hover:bg-indigo-700 transition-all flex items-center gap-2">
                <Send size={18} /> Send
              </button>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}