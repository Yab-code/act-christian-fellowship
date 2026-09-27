"use client";

import React, { useState } from "react";
import {
  MdChatBubble,
  MdMail,
  MdDelete,
  MdReply,
  MdCheckCircle,
} from "react-icons/md";
import { useLanguage } from "@/lib/context/LanguageContext";
import { useAuth } from "@/lib/context/AuthContext";
import {
  subscribeContactMessages,
  replyToContactMessage,
  deleteContactMessage,
  type MessageItem,
} from "@/lib/contactMessages";
import { logAuditEvent } from "@/lib/audit";

export default function SuperAdminContactMessagesPage() {
  const { adminUser } = useAuth();
  const { language } = useLanguage();
  const isAmh = language === "am";

  const [messages, setMessages] = useState<MessageItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeReply, setActiveReply] = useState<MessageItem | null>(null);
  const [replyText, setReplyText] = useState("");
  const [notice, setNotice] = useState<string | null>(null);

  React.useEffect(() => {
    const unsub = subscribeContactMessages((items) => {
      setMessages(items);
      setLoading(false);
    });
    return () => unsub();
  }, []);

  const handleSendReply = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeReply || !replyText.trim()) return;

    try {
      await replyToContactMessage(activeReply.id, replyText);

      if (adminUser) {
        await logAuditEvent({
          actorUid: adminUser.uid,
          actorEmail: adminUser.email,
          actorName: adminUser.displayName,
          actorRole: adminUser.role,
          action: "REPLY_CONTACT_MESSAGE",
          module: "contact_messages",
          targetId: activeReply.id,
          details: `Sent reply to ${activeReply.sender} (${activeReply.email}) regarding "${activeReply.subject}".`,
        });
      }

      setActiveReply(null);
      setReplyText("");
      setNotice(`Reply recorded for ${activeReply.sender}.`);
      setTimeout(() => setNotice(null), 3000);
    } catch (err) {
      console.error("Error replying to message:", err);
      alert("Failed to send reply.");
    }
  };

  const handleDelete = async (msg: MessageItem) => {
    if (!confirm(`Delete message from "${msg.sender}"?`)) return;
    try {
      await deleteContactMessage(msg.id);
      if (adminUser) {
        await logAuditEvent({
          actorUid: adminUser.uid,
          actorEmail: adminUser.email,
          actorName: adminUser.displayName,
          actorRole: adminUser.role,
          action: "DELETE_CONTACT_MESSAGE",
          module: "contact_messages",
          targetId: msg.id,
          details: `Deleted contact message from ${msg.sender}.`,
        });
      }
      setNotice("Message deleted.");
      setTimeout(() => setNotice(null), 3000);
    } catch (err) {
      console.error("Error deleting message:", err);
      alert("Failed to delete message.");
    }
  };

  return (
    <div className="space-y-6 pb-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-on-surface-variant mb-1">
            <span>Ministry Operations</span>
            <span>&rarr;</span>
            <span className="text-secondary font-bold">Contact Messages</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-on-surface tracking-tight">
            {isAmh ? "የመረጃ እና የጥያቄዎች ሳጥን" : "Campus Inquiries & Messages"}
          </h1>
          <p className="text-xs sm:text-sm text-on-surface-variant max-w-2xl mt-1">
            {isAmh
              ? "በድረ-ገጹ በኩል ከተማሪዎች እና እንግዶች የተላኩ ጥያቄዎች እና ምላሾች"
              : "Review contact submissions, partnership requests, and student inquiries."}
          </p>
        </div>

        <div className="px-3 py-1.5 rounded-xl bg-secondary/10 text-secondary text-xs font-bold">
          {messages.filter((m) => m.status === "unread").length} Unread Messages
        </div>
      </div>

      {notice && (
        <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 dark:text-emerald-300 text-xs font-semibold flex items-center gap-2">
          <MdCheckCircle className="text-[18px]" />
          <span>{notice}</span>
        </div>
      )}

      {/* Messages List */}
      {loading ? (
        <div className="py-16 text-center text-xs text-on-surface-variant animate-pulse">
          Loading contact messages from Firestore...
        </div>
      ) : messages.length === 0 ? (
        <div className="py-16 text-center bg-surface-container-lowest rounded-3xl border border-dashed border-surface-container-high/60 p-8 flex flex-col items-center">
          <MdChatBubble className="text-4xl text-on-surface-variant/40 mb-3" />
          <h4 className="text-base font-bold text-on-surface">No inquiries or messages received yet</h4>
          <p className="text-xs text-on-surface-variant mt-1 max-w-sm">
            Inquiries submitted via the public Contact page will appear here for review and reply.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className="p-5 rounded-2xl bg-surface-container-lowest border border-surface-container-high/60 shadow-sm flex flex-col justify-between gap-3"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-sm font-bold text-on-surface">{msg.subject}</h3>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                        msg.status === "unread"
                          ? "bg-secondary-fixed text-on-secondary-fixed"
                          : "bg-surface-container text-on-surface-variant"
                      }`}
                    >
                      {msg.status}
                    </span>
                  </div>
                  <div className="text-xs text-on-surface-variant mt-0.5">
                    From: <span className="font-semibold text-on-surface">{msg.sender}</span> ({msg.email}) • {msg.date}
                  </div>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setActiveReply(msg)}
                    className="px-3 py-1.5 rounded-lg bg-surface-container-low hover:bg-surface-container text-secondary text-xs font-semibold flex items-center gap-1 border border-surface-container-high cursor-pointer"
                  >
                    <MdReply className="text-[16px]" />
                    <span>Reply</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(msg)}
                    className="p-1.5 rounded-lg text-on-surface-variant hover:text-error cursor-pointer"
                  >
                    <MdDelete className="text-[16px]" />
                  </button>
                </div>
              </div>

              <p className="p-3 rounded-xl bg-surface-container-low text-xs text-on-surface-variant leading-relaxed">
                {msg.message}
              </p>
              {msg.replyText && (
                <div className="p-3 rounded-xl bg-secondary/5 border border-secondary/20 text-xs text-on-surface">
                  <span className="font-bold text-secondary block mb-1">Our Response:</span>
                  {msg.replyText}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Reply Modal */}
      {activeReply && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            onClick={() => setActiveReply(null)}
            className="fixed inset-0 bg-black/60 backdrop-blur-xs"
          />
          <div className="relative w-full max-w-md bg-surface-container-lowest border border-surface-container-high rounded-3xl p-6 shadow-2xl z-10 space-y-3.5">
            <h3 className="text-base font-bold text-on-surface pb-2 border-b border-surface-container-high">
              Reply to {activeReply.sender}
            </h3>

            <div className="p-3 rounded-xl bg-surface-container-low text-xs text-on-surface-variant">
              Re: {activeReply.subject} ({activeReply.email})
            </div>

            <form onSubmit={handleSendReply} className="space-y-3 text-xs">
              <textarea
                rows={4}
                required
                value={replyText}
                onChange={(e) => setReplyText(e.target.value)}
                placeholder="Type your official fellowship response..."
                className="w-full px-3 py-2 rounded-xl bg-surface-container-low border border-surface-container-high text-xs text-on-surface focus:outline-none focus:ring-1 focus:ring-secondary"
              />

              <div className="flex justify-end gap-2 pt-2 border-t border-surface-container-high">
                <button
                  type="button"
                  onClick={() => setActiveReply(null)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-on-surface-variant hover:bg-surface-container"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-primary text-on-primary hover:bg-primary-container text-xs font-bold shadow-sm"
                >
                  Send Response
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
