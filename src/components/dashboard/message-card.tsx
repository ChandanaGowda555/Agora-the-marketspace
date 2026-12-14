"use client";

import React from "react";
import { MessageSquare } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Message } from "@/types/database";

function formatRelativeTime(timestamp: string): string {
  const diff = Date.now() - new Date(timestamp).getTime();
  const minutes = Math.floor(diff / 60000);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}

interface MessageCardProps {
  message: Message;
  currentOrgId: string;
  onClick?: () => void;
  className?: string;
}

export function MessageCard({ message, currentOrgId, onClick, className }: MessageCardProps) {
  const isIncoming = (message.receiver_id ?? message.recipient_org_id) === currentOrgId;
  const counterparty = isIncoming ? message.sender : message.recipient;
  const unread = isIncoming && !(message.is_read ?? message.read);

  return (
    <button
      onClick={onClick}
      className={cn(
        "w-full flex items-start gap-3 p-4 rounded-xl border text-left transition-all cursor-pointer",
        unread
          ? "bg-primary/5 border-primary/15 hover:border-primary/25"
          : "bg-ivory/40 border-primary/8 hover:border-primary/15",
        className
      )}
    >
      <div className={cn(
        "p-2 rounded-lg border flex-shrink-0",
        unread ? "bg-primary/10 border-primary/15 text-primary" : "bg-ivory border-primary/10 text-dark/40"
      )}>
        <MessageSquare className="h-4 w-4" />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between gap-2">
          <p className={cn("text-xs truncate", unread ? "font-bold text-dark" : "font-semibold text-dark/80")}>
            {counterparty?.name ?? "Unknown Organization"}
          </p>
          <span className="text-[10px] text-dark/35 flex-shrink-0">
            {formatRelativeTime(message.created_at)}
          </span>
        </div>
        {message.subject && (
          <p className={cn("text-[11px] mt-0.5 truncate", unread ? "text-dark/70" : "text-dark/50")}>
            {message.subject}
          </p>
        )}
        <p className="text-[11px] text-dark/45 mt-1 line-clamp-1 font-light">{message.content ?? message.message}</p>
      </div>
      {unread && (
        <span className="h-2 w-2 rounded-full bg-secondary flex-shrink-0 mt-1" />
      )}
    </button>
  );
}
