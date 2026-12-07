import React, { useEffect, useState } from 'react';
import { MessageSquare, Send, Search } from 'lucide-react';
import { ChatMessage, Employee } from '../types';

interface MessagesViewProps {
  employees: Employee[];
  messages: ChatMessage[];
  onSendMessage: (employeeId: string, text: string) => void;
  onMarkThreadRead: (employeeId: string) => void;
}

export const MessagesView: React.FC<MessagesViewProps> = ({
  employees,
  messages,
  onSendMessage,
  onMarkThreadRead
}) => {
  const staff = employees.filter(e => e.id !== 'emp-1');
  const [selectedEmpId, setSelectedEmpId] = useState<string>(staff[0]?.id || employees[0]?.id || '');
  const [search, setSearch] = useState('');
  const [replyText, setReplyText] = useState('');

  useEffect(() => {
    if (selectedEmpId) {
      onMarkThreadRead(selectedEmpId);
    }
  }, [selectedEmpId, messages.length]);

  const filteredStaff = staff.filter(e =>
    e.name.toLowerCase().includes(search.toLowerCase())
  );

  const selectedEmp = employees.find(e => e.id === selectedEmpId);
  const threadMessages = messages
    .filter(m => m.employeeId === selectedEmpId)
    .sort((a, b) => a.createdAt.localeCompare(b.createdAt));

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!replyText.trim() || !selectedEmpId) return;
    onSendMessage(selectedEmpId, replyText.trim());
    setReplyText('');
  };

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-semibold text-slate-900 tracking-tight">
          Team-Nachrichten & Kommunikation
        </h1>
        <p className="text-xs text-slate-500 mt-1">
          Alle Nachrichten zwischen Leitung und Mitarbeitern werden dauerhaft gespeichert.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left: Employee List */}
        <div className="lg:col-span-4 bg-white rounded-2xl border border-slate-200 shadow-xs p-3.5 space-y-3">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Mitarbeiter suchen..."
              className="w-full pl-8 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs"
            />
          </div>

          <div className="space-y-1.5 max-h-[540px] overflow-y-auto pr-1">
            {filteredStaff.map(emp => {
              const empMsgs = messages.filter(m => m.employeeId === emp.id);
              const lastMsg = empMsgs[empMsgs.length - 1];
              const unread = empMsgs.filter(m => m.senderRole === 'driver' && !m.readByAdmin).length;
              const isSelected = emp.id === selectedEmpId;

              return (
                <button
                  key={emp.id}
                  type="button"
                  onClick={() => setSelectedEmpId(emp.id)}
                  className={`w-full text-left p-2.5 rounded-xl border transition flex items-center justify-between gap-2 ${
                    isSelected
                      ? 'bg-brand-50 border-brand-500 ring-1 ring-brand-500/20'
                      : 'bg-white border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-8 h-8 rounded-full bg-brand-700 text-white font-bold text-xs flex items-center justify-center shrink-0">
                      {emp.avatar}
                    </div>
                    <div className="min-w-0">
                      <div className="font-bold text-slate-900 text-xs truncate">{emp.name}</div>
                      <div className="text-[11px] text-slate-500 truncate">
                        {lastMsg ? lastMsg.text : 'Noch keine Nachrichten'}
                      </div>
                    </div>
                  </div>
                  {unread > 0 && (
                    <span className="px-1.5 py-0.5 rounded-full bg-rose-600 text-white text-[10px] font-semibold tabular-nums shrink-0">
                      {unread}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Chat Thread */}
        <div className="lg:col-span-8 bg-white rounded-2xl border border-slate-200 shadow-xs flex flex-col h-[600px] overflow-hidden">
          <div className="px-5 py-3.5 border-b border-slate-200 bg-slate-50 flex items-center gap-2.5">
            <MessageSquare className="w-4 h-4 text-brand-600" />
            <div>
              <div className="font-bold text-slate-900 text-sm">
                {selectedEmp?.name || 'Mitarbeiter'}
              </div>
              <div className="text-[11px] text-slate-500">
                {selectedEmp?.role} · {selectedEmp?.phone || 'App-Chat'}
              </div>
            </div>
          </div>

          <div className="flex-1 p-5 overflow-y-auto space-y-3 bg-slate-50/40">
            {threadMessages.length === 0 ? (
              <div className="h-full flex items-center justify-center text-xs text-slate-400">
                Noch keine Nachrichten mit {selectedEmp?.name}. Schreibe unten eine Nachricht.
              </div>
            ) : (
              threadMessages.map(msg => {
                const isMe = msg.senderRole === 'admin';
                return (
                  <div
                    key={msg.id}
                    className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[75%] rounded-2xl px-3.5 py-2.5 text-xs shadow-2xs ${
                        isMe
                          ? 'bg-brand-700 text-white rounded-br-sm'
                          : 'bg-white border border-slate-200 text-slate-800 rounded-bl-sm'
                      }`}
                    >
                      <div className="font-bold text-[10px] opacity-75 mb-0.5">
                        {msg.senderName} ·{' '}
                        {new Date(msg.createdAt).toLocaleString('de-DE', {
                          day: '2-digit',
                          month: '2-digit',
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </div>
                      <div className="whitespace-pre-wrap leading-relaxed">{msg.text}</div>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          <form
            onSubmit={handleSend}
            className="p-3.5 border-t border-slate-200 bg-white flex items-center gap-2"
          >
            <input
              type="text"
              value={replyText}
              onChange={e => setReplyText(e.target.value)}
              placeholder={`Nachricht an ${selectedEmp?.name || 'Mitarbeiter'} schreiben...`}
              className="flex-1 px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs outline-none focus:ring-2 focus:ring-brand-600"
            />
            <button
              type="submit"
              disabled={!replyText.trim()}
              className="px-4 py-2.5 bg-brand-700 hover:bg-brand-800 disabled:opacity-40 text-white font-bold text-xs rounded-xl flex items-center gap-1.5"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Senden</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
