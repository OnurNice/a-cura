import React, { useEffect, useState } from 'react';
import { MessageSquare, Send, Search, ImagePlus, X } from 'lucide-react';
import { ChatMessage, Employee } from '../types';
import { readAndCompressFile } from '../lib/imageUtils';

interface MessagesViewProps {
  employees: Employee[];
  messages: ChatMessage[];
  onSendMessage: (employeeId: string, text: string, imageDataUrl?: string, imageName?: string) => void;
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
  const [pendingPhoto, setPendingPhoto] = useState<{ dataUrl: string; name: string } | null>(null);
  const [lightboxSrc, setLightboxSrc] = useState<string | null>(null);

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
    if ((!replyText.trim() && !pendingPhoto) || !selectedEmpId) return;
    onSendMessage(selectedEmpId, replyText.trim(), pendingPhoto?.dataUrl, pendingPhoto?.name);
    setReplyText('');
    setPendingPhoto(null);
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
                      {msg.imageDataUrl && (
                        <button
                          type="button"
                          onClick={() => setLightboxSrc(msg.imageDataUrl || null)}
                          className="block mb-1.5 rounded-xl overflow-hidden border border-black/10"
                        >
                          <img
                            src={msg.imageDataUrl}
                            alt={msg.imageName || 'Foto-Anhang'}
                            className="max-h-52 w-auto object-cover"
                          />
                        </button>
                      )}
                      {msg.text && <div className="whitespace-pre-wrap leading-relaxed">{msg.text}</div>}
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {pendingPhoto && (
            <div className="px-4 py-2 border-t border-slate-100 bg-slate-50 flex items-center gap-3">
              <img
                src={pendingPhoto.dataUrl}
                alt={pendingPhoto.name}
                className="h-12 w-12 rounded-lg object-cover border border-slate-200"
              />
              <span className="text-[11px] font-medium text-slate-600 truncate flex-1">
                {pendingPhoto.name}
              </span>
              <button
                type="button"
                onClick={() => setPendingPhoto(null)}
                className="p-1 text-slate-400 hover:text-rose-600"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          )}

          <form
            onSubmit={handleSend}
            className="p-3.5 border-t border-slate-200 bg-white flex items-center gap-2"
          >
            <label
              className="p-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl cursor-pointer transition shrink-0"
              title="Foto anhängen"
            >
              <ImagePlus className="w-4 h-4" />
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={e => {
                  const file = e.target.files?.[0];
                  if (!file) return;
                  readAndCompressFile(file, (dataUrl, fileName) =>
                    setPendingPhoto({ dataUrl, name: fileName })
                  );
                  e.target.value = '';
                }}
              />
            </label>
            <input
              type="text"
              value={replyText}
              onChange={e => setReplyText(e.target.value)}
              placeholder={`Nachricht an ${selectedEmp?.name || 'Mitarbeiter'} schreiben...`}
              className="flex-1 px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs outline-none focus:ring-2 focus:ring-brand-600"
            />
            <button
              type="submit"
              disabled={!replyText.trim() && !pendingPhoto}
              className="px-4 py-2.5 bg-brand-700 hover:bg-brand-800 disabled:opacity-40 text-white font-bold text-xs rounded-xl flex items-center gap-1.5"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Senden</span>
            </button>
          </form>
        </div>
      </div>

      {lightboxSrc && (
        <div
          onClick={() => setLightboxSrc(null)}
          className="fixed inset-0 z-50 bg-slate-900/80 flex items-center justify-center p-4"
        >
          <div className="relative max-w-3xl max-h-[90vh]" onClick={e => e.stopPropagation()}>
            <button
              type="button"
              onClick={() => setLightboxSrc(null)}
              className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-white text-slate-900 font-bold shadow flex items-center justify-center"
            >
              <X className="w-4 h-4" />
            </button>
            <img
              src={lightboxSrc}
              alt="Foto Großansicht"
              className="max-h-[85vh] rounded-2xl shadow-2xl object-contain bg-white"
            />
          </div>
        </div>
      )}
    </div>
  );
};
