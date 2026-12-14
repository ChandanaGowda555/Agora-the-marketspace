"use client";

import React, { useEffect, useState, useRef, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useOrganization } from "@/hooks/use-organization";
import { fetchMessages, createMessage, fetchOrganizationById, markMessagesAsRead } from "@/lib/dashboard/queries";
import type { Message, Organization } from "@/types/database";
import { MessageSquare, Send, Search, Inbox, Paperclip, FileText, X, Image as ImageIcon, Video } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import { uploadFile } from "@/lib/supabase/storage";

interface Thread {
  otherOrgId: string;
  otherOrgName: string;
  otherOrg: Organization | null;
  messages: Message[];
  latestMessage: Message;
  unreadCount: number;
}

function ThreadListItem({
  thread,
  active,
  onClick,
  orgId,
}: {
  thread: Thread;
  active: boolean;
  onClick: () => void;
  orgId: string;
}) {
  const latest = thread.latestMessage;
  const isUnread = thread.unreadCount > 0;
  const formattedTime = new Date(latest.created_at).toLocaleDateString([], {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <button
      onClick={onClick}
      className={cn(
        "w-full text-left p-3.5 rounded-xl border transition-all flex items-start justify-between gap-3 group relative overflow-hidden",
        active
          ? "bg-primary/5 border-primary/20 shadow-sm"
          : "bg-ivory/50 border-primary/5 hover:border-primary/15 hover:bg-primary/[0.02]"
      )}
    >
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-1.5 mb-1.5">
          <span className="text-[11px] font-bold text-dark truncate group-hover:text-primary transition-colors">
            {thread.otherOrgName}
          </span>
          {isUnread && (
            <span className="h-2 w-2 rounded-full bg-orange-500 animate-ping flex-shrink-0" />
          )}
        </div>
        <p className="text-[10px] text-dark/50 truncate font-light leading-relaxed">
          {latest.id === "draft" ? "Draft thread" : latest.message || latest.content}
        </p>
      </div>
      <div className="flex flex-col items-end gap-1.5 flex-shrink-0">
        <span className="text-[9px] text-dark/40 font-light">{formattedTime}</span>
        {isUnread && (
          <Badge variant="default" className="text-[8px] h-4 min-w-4 px-1 rounded-full bg-orange-500 border-none justify-center flex items-center">
            {thread.unreadCount}
          </Badge>
        )}
      </div>
    </button>
  );
}

function MessagesContent() {
  const { orgId } = useOrganization();
  const searchParams = useSearchParams();
  const queryTo = searchParams.get("to");

  const [threads, setThreads] = useState<Thread[]>([]);
  const [activeThread, setActiveThread] = useState<Thread | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [replyText, setReplyText] = useState("");
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [attachedFile, setAttachedFile] = useState<File | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const loadMessages = async (selectTargetId?: string) => {
    if (!orgId) return;
    try {
      const msgs = await fetchMessages(orgId);

      const threadsMap: Record<string, Thread> = {};

      msgs.forEach((msg) => {
        const isSender = msg.sender_id === orgId;
        const otherId = isSender ? msg.receiver_id : msg.sender_id;
        const otherOrg = isSender ? msg.recipient : msg.sender;
        const otherName = otherOrg?.name ?? "Unknown Organization";

        if (!threadsMap[otherId]) {
          threadsMap[otherId] = {
            otherOrgId: otherId,
            otherOrgName: otherName,
            otherOrg: otherOrg as Organization | null,
            messages: [],
            latestMessage: msg,
            unreadCount: 0,
          };
        }
        threadsMap[otherId].messages.push(msg);

        if (!msg.is_read && msg.receiver_id === orgId) {
          threadsMap[otherId].unreadCount += 1;
        }
      });

      Object.values(threadsMap).forEach((t) => {
        t.messages.sort(
          (a, b) => new Date(a.created_at).getTime() - new Date(b.created_at).getTime()
        );
      });

      let threadsList = Object.values(threadsMap).sort(
        (a, b) => new Date(b.latestMessage.created_at).getTime() - new Date(a.latestMessage.created_at).getTime()
      );

      if (queryTo && !threadsMap[queryTo]) {
        const queryOrg = await fetchOrganizationById(queryTo);
        if (queryOrg) {
          const newThread: Thread = {
            otherOrgId: queryTo,
            otherOrgName: queryOrg.name,
            otherOrg: queryOrg,
            messages: [],
            unreadCount: 0,
            latestMessage: {
              id: "draft",
              sender_id: orgId,
              receiver_id: queryTo,
              message: "Start a conversation...",
              content: "Start a conversation...",
              is_read: true,
              created_at: new Date().toISOString(),
            } as Message,
          };
          threadsList.unshift(newThread);
        }
      }

      setThreads(threadsList);

      const targetId = selectTargetId || queryTo;
      if (targetId) {
        const found = threadsList.find((t) => t.otherOrgId === targetId);
        if (found) {
          setActiveThread(found);
          if (found.unreadCount > 0) {
            await markMessagesAsRead(orgId, found.otherOrgId);
            found.unreadCount = 0;
          }
        }
      } else if (threadsList.length > 0 && !activeThread) {
        const firstReceived = threadsList.find((t) => t.latestMessage.sender_id !== orgId);
        if (firstReceived) {
          setActiveThread(firstReceived);
          if (firstReceived.unreadCount > 0) {
            await markMessagesAsRead(orgId, firstReceived.otherOrgId);
            firstReceived.unreadCount = 0;
          }
        } else {
          setActiveThread(threadsList[0]);
        }
      }
    } catch (err) {
      console.error("Error loading messages:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (orgId) {
      loadMessages();
    }
  }, [orgId, queryTo]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [activeThread?.messages?.length]);

  const handleSelectThread = async (thread: Thread) => {
    setActiveThread(thread);
    if (thread.unreadCount > 0 && orgId) {
      await markMessagesAsRead(orgId, thread.otherOrgId);
      setThreads((prev) =>
        prev.map((t) => (t.otherOrgId === thread.otherOrgId ? { ...t, unreadCount: 0 } : t))
      );
    }
  };

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if ((!replyText.trim() && !attachedFile) || !activeThread || !orgId) return;

    setSending(true);
    try {
      let finalFileUrl: string | undefined;
      let finalFileName: string | undefined;
      let finalFileType: string | undefined;
      let finalFileSize: number | undefined;

      if (attachedFile) {
        const path = `chats/${orgId}/${activeThread.otherOrgId}/${Date.now()}-${attachedFile.name.replace(/[^a-zA-Z0-9._-]/g, "_")}`;
        const { url, error: uploadErr } = await uploadFile("chat-attachments", path, attachedFile);
        if (uploadErr || !url) {
          alert("Failed to upload attachment: " + uploadErr);
          setSending(false);
          return;
        }
        finalFileUrl = url;
        finalFileName = attachedFile.name;
        finalFileType = attachedFile.type;
        finalFileSize = attachedFile.size;
      }

      let msgText = replyText.trim();
      if (!msgText && attachedFile) {
        msgText = `Sent attachment: ${attachedFile.name}`;
      }

      const subject = activeThread.messages[0]?.subject || `Discussion with ${activeThread.otherOrgName}`;
      const msg = await createMessage(
        orgId,
        activeThread.otherOrgId,
        msgText,
        subject,
        finalFileUrl,
        finalFileName,
        finalFileType,
        finalFileSize
      );

      if (msg) {
        setReplyText("");
        setAttachedFile(null);
        await loadMessages(activeThread.otherOrgId);
      } else {
        alert("Failed to send message. Please verify database connection.");
      }
    } catch (error) {
      console.error("Failed to send message:", error);
    } finally {
      setSending(false);
    }
  };

  if (!orgId) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px]">
        <p className="text-sm text-dark/45 font-light">Please select an organization workspace first.</p>
      </div>
    );
  }

  const receivedThreads = threads.filter(
    (t) => t.latestMessage.sender_id !== orgId && t.otherOrgName.toLowerCase().includes(searchQuery.toLowerCase())
  );
  
  const sentThreads = threads.filter(
    (t) => t.latestMessage.sender_id === orgId && t.otherOrgName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex flex-col gap-6 max-w-6xl mx-auto">
      <div>
        <h1 className="font-serif text-2xl lg:text-3xl text-dark tracking-tight">Messaging Workspace</h1>
        <p className="text-sm text-dark/55 font-light mt-1">
          Direct secure messages between ecosystem organizations.
        </p>
      </div>

      <div className="relative max-w-md">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-dark/30" />
        <input
          type="text"
          placeholder="Filter conversations by organization name..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-10 pr-4 py-2 text-xs rounded-xl border border-primary/10 bg-ivory focus:outline-none focus:ring-1 focus:ring-primary/20"
        />
      </div>

      {/* Top Section: Sent and Received Lists Side-by-Side */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Left Column: Received Threads */}
        <Card glow={false} className="p-5 flex flex-col min-h-[280px] max-h-[350px] bg-ivory/20">
          <div className="flex items-center justify-between border-b border-primary/5 pb-3 mb-3">
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-lg bg-orange-500/10 border border-orange-500/20 text-orange-600">
                <Inbox className="h-4 w-4" />
              </div>
              <h2 className="text-[11px] font-bold uppercase tracking-wider text-dark/70">Action Required (Received)</h2>
            </div>
            <Badge variant="outline" className="text-[9px] bg-orange-500/5 text-orange-600 border-orange-500/20">
              {threads.filter((t) => t.latestMessage.sender_id !== orgId).length} threads
            </Badge>
          </div>

          <div className="flex-1 overflow-y-auto flex flex-col gap-2 pr-1 custom-scrollbar">
            {loading ? (
              <div className="text-center py-10 text-xs text-dark/40 animate-pulse">Loading inbox...</div>
            ) : receivedThreads.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center text-center py-10 text-xs text-dark/40 border border-dashed border-primary/10 rounded-xl">
                <MessageSquare className="h-6 w-6 text-dark/15 mb-2" />
                <p>No conversations needing action.</p>
              </div>
            ) : (
              <AnimatePresence>
                {receivedThreads.map((t) => (
                  <motion.div
                    key={t.otherOrgId}
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -5 }}
                  >
                    <ThreadListItem
                      thread={t}
                      active={activeThread?.otherOrgId === t.otherOrgId}
                      onClick={() => handleSelectThread(t)}
                      orgId={orgId}
                    />
                  </motion.div>
                ))}
              </AnimatePresence>
            )}
          </div>
        </Card>

        {/* Right Column: Sent Threads */}
        <Card glow={false} className="p-5 flex flex-col min-h-[280px] max-h-[350px] bg-ivory/20">
          <div className="flex items-center justify-between border-b border-primary/5 pb-3 mb-3">
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-lg bg-primary/10 border border-primary/20 text-primary">
                <Send className="h-4 w-4" />
              </div>
              <h2 className="text-[11px] font-bold uppercase tracking-wider text-dark/70">Waiting for Reply (Sent)</h2>
            </div>
            <Badge variant="outline" className="text-[9px] bg-primary/5 text-primary border-primary/20">
              {threads.filter((t) => t.latestMessage.sender_id === orgId).length} threads
            </Badge>
          </div>

          <div className="flex-1 overflow-y-auto flex flex-col gap-2 pr-1 custom-scrollbar">
            {loading ? (
              <div className="text-center py-10 text-xs text-dark/40 animate-pulse">Loading outbox...</div>
            ) : sentThreads.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center text-center py-10 text-xs text-dark/40 border border-dashed border-primary/10 rounded-xl">
                <MessageSquare className="h-6 w-6 text-dark/15 mb-2" />
                <p>No waiting outbox messages.</p>
              </div>
            ) : (
              <AnimatePresence>
                {sentThreads.map((t) => (
                  <motion.div
                    key={t.otherOrgId}
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -5 }}
                  >
                    <ThreadListItem
                      thread={t}
                      active={activeThread?.otherOrgId === t.otherOrgId}
                      onClick={() => handleSelectThread(t)}
                      orgId={orgId}
                    />
                  </motion.div>
                ))}
              </AnimatePresence>
            )}
          </div>
        </Card>
      </div>

      {/* Bottom Section: View & Reply Message Section */}
      <Card glow={false} className="p-6 flex flex-col min-h-[480px] bg-ivory/10">
        {activeThread ? (
          <div className="flex flex-col flex-1 h-full gap-4">
            
            {/* View Section Header */}
            <div className="border-b border-primary/5 pb-4 flex justify-between items-center">
              <div>
                <h2 className="text-sm font-bold text-dark flex items-center gap-2">
                  <span>Conversation with</span>
                  <Link
                    href={`/dashboard/organizations/${activeThread.otherOrgId}`}
                    className="text-primary hover:underline italic font-serif text-base tracking-tight font-medium"
                  >
                    {activeThread.otherOrgName}
                  </Link>
                </h2>
                <p className="text-[10px] text-dark/45 mt-0.5 font-light">
                  Subject: {activeThread.messages[0]?.subject ?? `Direct Message Session`}
                </p>
              </div>
              {activeThread.unreadCount > 0 && (
                <Badge variant="default" className="text-[9px] bg-orange-500 animate-pulse border-none">
                  {activeThread.unreadCount} New Received
                </Badge>
              )}
            </div>

            {/* Conversation Messages Thread */}
            <div className="flex-1 overflow-y-auto max-h-[350px] border border-primary/5 rounded-2xl bg-ivory/50 p-5 flex flex-col gap-4 custom-scrollbar min-h-[220px]">
              {activeThread.messages.length === 0 ? (
                <div className="flex-1 flex flex-col items-center justify-center text-center py-16 text-dark/40">
                  <MessageSquare className="h-8 w-8 text-dark/15 mb-3" />
                  <p className="text-xs font-light">No messages yet. Send a message to start the conversation.</p>
                </div>
              ) : (
                activeThread.messages.map((msg, index) => {
                  const isMe = msg.sender_id === orgId;
                  return (
                    <div
                      key={msg.id || index}
                      className={cn("flex flex-col max-w-[70%]", isMe ? "self-end items-end" : "self-start items-start")}
                    >
                      <div
                        className={cn(
                          "px-4 py-2.5 rounded-2xl text-xs shadow-sm font-light leading-relaxed whitespace-pre-wrap flex flex-col gap-2",
                          isMe
                            ? "bg-primary text-white rounded-tr-none"
                            : "bg-ivory border border-primary/10 text-dark rounded-tl-none"
                        )}
                      >
                        {msg.file_url && (
                          <a
                            href={msg.file_url}
                            target="_blank"
                            rel="noreferrer"
                            className={cn(
                              "flex items-center gap-3 p-2.5 rounded-xl border text-xs font-normal transition-all hover:bg-opacity-80",
                              isMe 
                                ? "bg-white/10 border-white/20 text-white hover:bg-white/15" 
                                : "bg-primary/5 border-primary/10 text-primary hover:bg-primary/10"
                            )}
                          >
                            {msg.file_type?.includes("image") ? (
                              <ImageIcon className="h-4 w-4 flex-shrink-0" />
                            ) : msg.file_type?.includes("video") ? (
                              <Video className="h-4 w-4 flex-shrink-0" />
                            ) : (
                              <FileText className="h-4 w-4 flex-shrink-0" />
                            )}
                            <div className="flex-1 min-w-0">
                              <p className="truncate font-semibold text-[11px] leading-tight">
                                {msg.file_name ?? "Attachment"}
                              </p>
                              {msg.file_size && (
                                <p className={cn("text-[9px] mt-0.5", isMe ? "text-white/60" : "text-dark/40")}>
                                  {(msg.file_size / 1024).toFixed(0)} KB
                                </p>
                              )}
                            </div>
                          </a>
                        )}
                        {msg.message && (!msg.file_url || msg.message !== `Sent attachment: ${msg.file_name}`) && (
                          <div>{msg.message}</div>
                        )}
                      </div>
                      <span className="text-[9px] text-dark/35 mt-1 px-1">
                        {new Date(msg.created_at).toLocaleString([], {
                          month: "short",
                          day: "numeric",
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </span>
                    </div>
                  );
                })
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Attached file preview if exists */}
            {attachedFile && (
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-primary/10 bg-primary/5 text-xs text-dark/75 w-fit mt-2">
                <FileText className="h-4 w-4 text-primary/60" />
                <span className="truncate max-w-[180px] font-semibold">{attachedFile.name}</span>
                <span className="text-[10px] text-dark/40">({(attachedFile.size / 1024).toFixed(0)} KB)</span>
                <button type="button" onClick={() => setAttachedFile(null)} className="text-dark/30 hover:text-secondary cursor-pointer ml-1">
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            )}

            {/* View Section Reply Footer Input */}
            <form onSubmit={handleSend} className="border-t border-primary/5 pt-4 flex gap-3 items-end">
              <input
                type="file"
                ref={fileInputRef}
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) {
                    if (file.size > 1024 * 1024) {
                      alert("File too large. Maximum allowed size is 1MB.");
                      return;
                    }
                    setAttachedFile(file);
                  }
                }}
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                disabled={sending}
                className="h-11 w-11 rounded-xl border border-primary/10 hover:border-primary/25 bg-ivory/40 hover:bg-ivory/70 text-dark/50 hover:text-dark flex items-center justify-center transition-all cursor-pointer flex-shrink-0 disabled:opacity-50"
              >
                <Paperclip className="h-4 w-4" />
              </button>
              <textarea
                rows={2}
                value={replyText}
                onChange={(e) => setReplyText(e.target.value)}
                placeholder={`Type a reply to ${activeThread.otherOrgName}...`}
                className="flex-1 rounded-xl border border-primary/10 bg-ivory/40 p-3.5 text-xs focus:outline-none focus:ring-1 focus:ring-primary/20 resize-none font-light leading-normal"
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    handleSend(e);
                  }
                }}
              />
              <Button type="submit" size="md" variant="primary" disabled={sending || (!replyText.trim() && !attachedFile)} className="gap-1.5 h-11 px-5 text-xs font-semibold">
                {sending ? "Sending..." : "Send"}
                <Send className="h-3 w-3" />
              </Button>
            </form>

          </div>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-center py-20">
            <div className="p-4 rounded-full bg-primary/5 border border-primary/10 mb-4 animate-pulse">
              <MessageSquare className="h-8 w-8 text-primary/30" />
            </div>
            <h3 className="font-serif text-base text-dark">No Conversation Selected</h3>
            <p className="text-xs text-dark/45 mt-1 max-w-xs font-light">
              Select an action item or a sent thread from the lists above to view details and send messages.
            </p>
          </div>
        )}
      </Card>
    </div>
  );
}

export default function MessagesPage() {
  return (
    <Suspense fallback={<div className="text-center py-16 text-xs text-dark/40">Loading messaging workspace...</div>}>
      <MessagesContent />
    </Suspense>
  );
}
