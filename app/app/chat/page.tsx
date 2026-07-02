'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useMediMate } from '@/context/MediMateContext';
import { Card, CardContent, Toast } from '@/components/ui';
import {
  MessageSquare,
  Send,
  Paperclip,
  Plus,
  Bot
} from 'lucide-react';

export default function ChatPage() {
  const { activeMember, chatSessions, addChatMessage } = useMediMate();
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [attachedFile, setAttachedFile] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  // Active member's messages
  const activeSessionMessages = chatSessions[activeMember.id] || [];

  // Scroll to bottom
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [activeSessionMessages, isTyping]);

  const promptChips = [
    { label: 'Explain my blood report', type: 'report' },
    { label: 'What does Telma 40 do?', type: 'medication' },
    { label: 'I have fever since 2 days', type: 'symptom' },
    { label: 'Can I take Asthalin with other meds?', type: 'medication' }
  ];

  const handleSend = (textToSend: string, type: 'general' | 'symptom' | 'report' | 'medication' = 'general') => {
    if (!textToSend.trim()) return;

    // Add user message
    addChatMessage(textToSend, 'user', type);
    setInputText('');
    setAttachedFile(null);
    setIsTyping(true);

    // Simulate clinical response
    setTimeout(() => {
      let botResponse = '';
      const textLower = textToSend.toLowerCase();

      if (textLower.includes('blood report') || textLower.includes('cmp') || textLower.includes('cbc')) {
        botResponse = `Based on the comprehensive metabolic panel (CMP) reports for ${activeMember.name}:
- **Total Cholesterol**: 215 mg/dL (Flagged as Slightly High, target is < 200).
- **Vitamin D**: 22 ng/mL (Flagged as Low/Insufficiency, target is 30-100).
- All renal (BUN, Creatinine) and hepatic factors are normal.

*Clinical Guidance*: Low vitamin D is very common and typically treated with weekly D3 capsules or daily multivitamin (like Zincovit). Borderline cholesterol can often be managed through diet adjustments. Please discuss these values with Dr. Rajesh Mehta at your upcoming check-up on July 10th.`;
      } else if (textLower.includes('telma') || textLower.includes('telmisartan')) {
        botResponse = `**Telma 40 (Telmisartan 40mg)** is an Angiotensin II Receptor Blocker (ARB) widely prescribed in India to manage high blood pressure (hypertension) or protect kidneys in diabetic patients.

*Key Instructions*:
- Take it once daily in the morning, ideally at the same time, before or after breakfast.
- Unlike ACE inhibitors, Telma 40 rarely causes a dry cough.
- Monitor your blood pressure periodically to track its effectiveness.
- Do not stop taking this medication abruptly without consulting Dr. Sunita Rao.`;
      } else if (textLower.includes('fever')) {
        botResponse = `You mentioned having a fever for 2 days. 

*Clinical Guidelines*:
1. **Monitor Temperature**: Keep track of the readings using a thermometer.
2. **Medication Support**: You can take Calpol 650 or Crocin (Paracetamol) to lower the fever and relieve body aches, maintaining at least a 6-hour gap between doses.
3. **Hydration**: Sip water, coconut water, or ORS solutions. Fevers cause rapid fluid loss.
4. **Rest**: Limit strenuous activity.

*Warning Signs*: Seek immediate evaluation at Max Hospital if you experience a stiff neck, severe headache, breathing trouble, or if the fever exceeds 103°F (39.4°C). If it is a moderate fever without warning signs, consult Dr. Rajesh Mehta if it persists beyond 3 days.`;
      } else if (textLower.includes('asthalin') || textLower.includes('salbutamol')) {
        botResponse = `**Asthalin** is a fast-acting bronchodilator (Salbutamol rescue inhaler) used to relieve acute asthma symptoms, wheezing, or chest tightness.

*Usage Guidelines*:
- Use 1-2 puffs as needed when experiencing breathing difficulties or wheezing.
- Keep the inhaler with you at all times.
- If you find yourself needing the inhaler more than twice a week (excluding before exercise), it indicates your asthma is not fully controlled. You should review your controller medications with Dr. Rajesh Mehta.
- **Drug Conflicts**: Avoid taking beta-blockers (often prescribed for BP) alongside Asthalin as they block its airway-dilating effects.`;
      } else {
        botResponse = `Thank you for sharing that. As your MediMate Health Assistant, I have recorded this in your session. 

If this relates to a specific concern, I can help you check symptoms, understand medication parameters, or draft questions for your next doctor's visit. For serious or worsening symptoms, please contact Dr. Rajesh Mehta or consult Max Hospital emergency wing.`;
      }

      addChatMessage(botResponse, 'assistant', type);
      setIsTyping(false);
    }, 1200);
  };

  const simulateAttachment = () => {
    setAttachedFile('Blood_Report_June_2026.pdf');
    setToastMessage('Report attached! Ask questions like "Explain my blood report".');
  };

  const [toastMessage, setToastMessage] = useState<string | null>(null);

  return (
    <div className="flex gap-6 h-[calc(100vh-8.5rem)] min-h-0 bg-white border border-slate-200/80 rounded-xl overflow-hidden shadow-xs">
      {/* Chat Sidebar (History) */}
      <div className="w-64 border-r border-slate-150 flex flex-col bg-slate-50 shrink-0 hidden md:flex">
        {/* Sidebar Header */}
        <div className="p-4 border-b border-slate-150 flex items-center justify-between">
          <h2 className="text-xs font-bold text-slate-800 uppercase tracking-wider">Chat Sessions</h2>
          <button 
            onClick={() => {
              addChatMessage("Hi! I can help you review reports, clarify medication instructions, or inspect symptoms. How can I help you?", "assistant");
              setToastMessage("New session started.");
            }}
            className="p-1.5 hover:bg-slate-200/60 rounded-lg text-slate-500 hover:text-slate-800 transition cursor-pointer"
            title="New Chat"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>

        {/* History List */}
        <div className="flex-1 overflow-y-auto p-3 space-y-1">
          <div className="text-[10px] font-bold text-slate-400 uppercase px-3 py-1">Recent Conversations</div>
          <button className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg bg-teal-50/50 text-teal-800 border border-teal-100 text-xs font-medium text-left cursor-pointer transition">
            <MessageSquare className="w-4 h-4 text-teal-600 shrink-0" />
            <span className="truncate flex-1">Active Consultation</span>
          </button>
          <button 
            onClick={() => handleSend("Explain my blood report", "report")}
            className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-slate-600 hover:bg-slate-150 text-xs font-medium text-left cursor-pointer transition"
          >
            <MessageSquare className="w-4 h-4 text-slate-400 shrink-0" />
            <span className="truncate">Report Summary Review</span>
          </button>
          <button 
            onClick={() => handleSend("What does Telma 40 do?", "medication")}
            className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-slate-600 hover:bg-slate-150 text-xs font-medium text-left cursor-pointer transition"
          >
            <MessageSquare className="w-4 h-4 text-slate-400 shrink-0" />
            <span className="truncate">Medication Details</span>
          </button>
        </div>
      </div>

      {/* Main Chat Workspace */}
      <div className="flex-1 flex flex-col min-w-0 bg-white">
        {/* Chat Header */}
        <div className="p-4 border-b border-slate-150 flex items-center justify-between bg-slate-50/20 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-teal-50 border border-teal-100 flex items-center justify-center text-primary-600">
              <Bot className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xs font-bold text-slate-900 leading-tight">Clinical Assistant</h2>
              <span className="text-[10px] text-slate-500 font-medium">MediMate Assistant &bull; Always educational</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] bg-slate-100 text-slate-600 font-semibold px-2 py-0.5 rounded border border-slate-150">
              Patient: {activeMember.name}
            </span>
          </div>
        </div>

        {/* Message Feed Area */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {activeSessionMessages.map((msg) => {
            const isUser = msg.sender === 'user';
            return (
              <div
                key={msg.id}
                className={`flex gap-3 max-w-[85%] ${isUser ? 'ml-auto flex-row-reverse' : ''}`}
              >
                {/* Avatar */}
                <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 text-xs font-bold ${
                  isUser ? 'bg-slate-200 text-slate-700' : 'bg-teal-50 border border-teal-150 text-primary-600'
                }`}>
                  {isUser ? activeMember.avatar : <Bot className="w-4 h-4" />}
                </div>

                {/* Message Content */}
                <div className="space-y-1">
                  <div className={`rounded-xl p-3.5 text-xs sm:text-sm leading-relaxed border ${
                    isUser 
                      ? 'bg-slate-900 border-slate-950 text-white shadow-xs' 
                      : 'bg-slate-50/50 border-slate-150 text-slate-800'
                  }`}>
                    <p className="whitespace-pre-line">{msg.text}</p>
                  </div>
                  <p className={`text-[9px] text-slate-400 ${isUser ? 'text-right' : ''}`}>
                    {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
              </div>
            );
          })}

          {/* Typing state */}
          {isTyping && (
            <div className="flex gap-3 max-w-[85%]">
              <div className="w-8 h-8 rounded-full bg-teal-50 border border-teal-150 flex items-center justify-center text-primary-600">
                <Bot className="w-4 h-4" />
              </div>
              <div className="bg-slate-50/50 border border-slate-150 rounded-xl p-3.5 flex items-center gap-1">
                <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Suggested Prompt Chips */}
        {activeSessionMessages.length < 3 && (
          <div className="px-6 py-2 flex flex-wrap gap-2 shrink-0 border-t border-slate-50">
            {promptChips.map((chip, idx) => (
              <button
                key={idx}
                onClick={() => handleSend(chip.label, chip.type as any)}
                className="text-[11px] font-semibold text-slate-600 hover:text-slate-900 bg-slate-50 border border-slate-200 hover:bg-slate-100 px-3 py-1.5 rounded-full cursor-pointer transition"
              >
                {chip.label}
              </button>
            ))}
          </div>
        )}

        {/* Input Form Bar */}
        <div className="p-4 border-t border-slate-150 bg-slate-50/50 shrink-0">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend(inputText);
            }}
            className="flex items-center gap-2 bg-white border border-slate-200 rounded-lg p-1 shadow-xs"
          >
            {/* Attachment Button */}
            <button
              type="button"
              onClick={simulateAttachment}
              className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-50 rounded-md transition cursor-pointer"
              title="Attach File"
            >
              <Paperclip className="w-4.5 h-4.5" />
            </button>

            {/* Main Text Input */}
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder={attachedFile ? `Attached: ${attachedFile} | Ask questions...` : "Ask about medicines, blood reports, or symptoms..."}
              className="flex-1 text-xs sm:text-sm border-0 focus:outline-hidden focus:ring-0 px-2 py-1.5 text-slate-800 placeholder-slate-400"
            />

            {/* Send Button */}
            <button
              type="submit"
              disabled={!inputText.trim()}
              className="bg-primary-600 hover:bg-primary-700 text-white rounded-md p-2 transition disabled:opacity-55 disabled:cursor-not-allowed shrink-0 cursor-pointer"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>

          {attachedFile && (
            <div className="mt-2 flex items-center gap-2 text-[10px] text-teal-800 bg-teal-50 border border-teal-150 px-2.5 py-1 rounded-md max-w-fit">
              <span>Attached: {attachedFile}</span>
              <button 
                onClick={() => setAttachedFile(null)}
                className="text-teal-900 font-bold hover:underline ml-1"
              >
                Remove
              </button>
            </div>
          )}
        </div>
      </div>

      {toastMessage && (
        <Toast
          message={toastMessage}
          type="info"
          onClose={() => setToastMessage(null)}
        />
      )}
    </div>
  );
}
