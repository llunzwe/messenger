import { useState } from "react"
import { Button } from "@workspace/ui/components/button"
import { AvatarWithPresence } from "@workspace/ui/components/avatar"
import { Timestamp } from "@workspace/ui/components/timestamp"
import { UnreadBadge, UnreadDot } from "@workspace/ui/components/unread-badge"
import { TypingIndicator } from "@workspace/ui/components/typing-indicator"
import { MessageStatus, ReadReceipts } from "@workspace/ui/components/message-status"
import { ConversationItem, type ConversationParticipant, type LastMessage } from "@workspace/ui/components/conversation-item"
import { ConversationList } from "@workspace/ui/components/conversation-list"
import { MessageBubble, type MessageReaction } from "@workspace/ui/components/message-bubble"
import { MessageInput } from "@workspace/ui/components/message-input"

// Demo data
const demoParticipants: ConversationParticipant[] = [
  { id: "1", name: "Alice Johnson", avatar: undefined, presenceStatus: "online" },
  { id: "2", name: "Bob Smith", avatar: undefined, presenceStatus: "away" },
  { id: "3", name: "Carol Williams", avatar: undefined, presenceStatus: "offline" },
]

const demoConversations = [
  {
    id: "1",
    participants: [demoParticipants[0]],
    lastMessage: {
      id: "m1",
      content: "Hey! How are you doing today?",
      senderId: "1",
      timestamp: new Date(Date.now() - 1000 * 60 * 5),
      type: "text",
      isFromMe: false,
    } as LastMessage,
    unreadCount: 2,
    isPinned: true,
    isMuted: false,
    isGroup: false,
  },
  {
    id: "2",
    participants: [demoParticipants[1]],
    lastMessage: {
      id: "m2",
      content: "The project looks great! Let's schedule a review meeting.",
      senderId: "2",
      timestamp: new Date(Date.now() - 1000 * 60 * 30),
      type: "text",
      isFromMe: false,
    } as LastMessage,
    unreadCount: 0,
    isPinned: false,
    isMuted: false,
    isGroup: false,
  },
  {
    id: "3",
    participants: demoParticipants,
    lastMessage: {
      id: "m3",
      content: "Team standup at 10 AM tomorrow",
      senderId: "1",
      senderName: "Alice",
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2),
      type: "text",
      isFromMe: true,
    } as LastMessage,
    unreadCount: 5,
    isPinned: false,
    isMuted: true,
    isGroup: true,
    groupName: "Design Team",
  },
]

const demoMessages = [
  {
    id: "1",
    content: "Hi Alice! Thanks for reaching out.",
    sender: { id: "current", name: "You" },
    timestamp: new Date(Date.now() - 1000 * 60 * 4),
    status: "read" as const,
    isOwn: true,
    reactions: [
      { emoji: "👍", count: 1, isOwn: true },
    ] as MessageReaction[],
  },
  {
    id: "2",
    content: "I wanted to discuss the new design system updates. Are you available for a quick call?",
    sender: demoParticipants[0],
    timestamp: new Date(Date.now() - 1000 * 60 * 3),
    isOwn: false,
  },
  {
    id: "3",
    content: "Sure! I'm free now. What would you like to go over?",
    sender: { id: "current", name: "You" },
    timestamp: new Date(Date.now() - 1000 * 60 * 2),
    status: "delivered" as const,
    isOwn: true,
  },
  {
    id: "4",
    content: "Let's talk about the new color palette and typography scale. I've made some updates based on the accessibility audit.",
    sender: demoParticipants[0],
    timestamp: new Date(Date.now() - 1000 * 60),
    isOwn: false,
    replyTo: {
      messageId: "3",
      content: "Sure! I'm free now. What would you like to go over?",
      senderName: "You",
    },
  },
]

export function App() {
  const [activeConversation, setActiveConversation] = useState("1")
  const [messageText, setMessageText] = useState("")
  const [messages, setMessages] = useState(demoMessages)
  const [isTyping, setIsTyping] = useState(false)

  const handleSendMessage = (content: string) => {
    const newMessage = {
      id: String(Date.now()),
      content,
      sender: { id: "current", name: "You" },
      timestamp: new Date(),
      status: "sending" as const,
      isOwn: true,
    }
    setMessages([...messages, newMessage])
    
    // Simulate message status updates
    setTimeout(() => {
      setMessages(prev => prev.map(m => 
        m.id === newMessage.id ? { ...m, status: "sent" as const } : m
      ))
    }, 1000)
    
    setTimeout(() => {
      setMessages(prev => prev.map(m => 
        m.id === newMessage.id ? { ...m, status: "delivered" as const } : m
      ))
    }, 2000)
  }

  const activeConv = demoConversations.find(c => c.id === activeConversation)

  return (
    <div className="flex h-svh bg-background">
      {/* Sidebar - Conversation List */}
      <aside className="hidden w-80 flex-col border-r border-border md:flex">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-border p-4">
          <h1 className="text-lg font-semibold">OpenChat</h1>
          <div className="flex items-center gap-2">
            <AvatarWithPresence
              src={undefined}
              fallback="Y"
              size="sm"
              presenceStatus="online"
            />
          </div>
        </div>

        {/* Search placeholder */}
        <div className="border-b border-border p-3">
          <div className="flex items-center gap-2 rounded-xl bg-muted/50 px-3 py-2 text-sm text-muted-foreground">
            <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
            <span>Search conversations...</span>
          </div>
        </div>

        {/* Conversation List */}
        <ConversationList
          conversations={demoConversations}
          activeConversationId={activeConversation}
          onSelect={setActiveConversation}
          className="flex-1 overflow-y-auto"
        />
      </aside>

      {/* Main Chat Area */}
      <main className="flex flex-1 flex-col">
        {/* Chat Header */}
        <header className="flex items-center justify-between border-b border-border px-4 py-3">
          <div className="flex items-center gap-3">
            <AvatarWithPresence
              src={activeConv?.participants[0]?.avatar}
              fallback={activeConv?.participants[0]?.name.charAt(0) || "?"}
              presenceStatus={activeConv?.participants[0]?.presenceStatus}
            />
            <div>
              <h2 className="font-medium">{activeConv?.groupName || activeConv?.participants[0]?.name}</h2>
              {isTyping ? (
                <TypingIndicator userCount={1} showText={false} variant="subtle" size="sm" />
              ) : (
                <p className="text-xs text-muted-foreground">
                  {activeConv?.participants[0]?.presenceStatus === "online" ? "Active now" : "Last seen recently"}
                </p>
              )}
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon-sm" aria-label="Search in conversation">
              <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
              </svg>
            </Button>
            <Button variant="ghost" size="icon-sm" aria-label="Conversation info">
              <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="16" x2="12" y2="12" />
                <line x1="12" y1="8" x2="12.01" y2="8" />
              </svg>
            </Button>
          </div>
        </header>

        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto p-4">
          <div className="mx-auto flex max-w-3xl flex-col gap-4">
            {/* Date separator */}
            <div className="flex items-center justify-center">
              <span className="rounded-full bg-muted px-3 py-1 text-xs text-muted-foreground">
                Today
              </span>
            </div>

            {/* Messages */}
            {messages.map((msg) => (
              <MessageBubble
                key={msg.id}
                id={msg.id}
                content={msg.content}
                sender={msg.sender}
                timestamp={msg.timestamp}
                status={msg.status}
                isOwn={msg.isOwn}
                reactions={msg.reactions}
                replyTo={msg.replyTo}
                onReact={(emoji) => console.log("React with", emoji)}
                onReply={() => console.log("Reply to", msg.id)}
                onDelete={() => console.log("Delete", msg.id)}
                onForward={() => console.log("Forward", msg.id)}
                onEdit={() => console.log("Edit", msg.id)}
                onCopy={() => console.log("Copy", msg.id)}
              />
            ))}

            {/* Typing indicator demo */}
            {isTyping && (
              <TypingIndicator
                userCount={1}
                userNames={[activeConv?.participants[0]?.name || "Someone"]}
              />
            )}
          </div>
        </div>

        {/* Message Input */}
        <div className="border-t border-border p-4">
          <div className="mx-auto max-w-3xl">
            <MessageInput
              value={messageText}
              onChange={(e) => setMessageText(e.currentTarget.value)}
              onSend={handleSendMessage}
              placeholder="Type a message..."
              showFormattingToolbar
              showEmojiPicker
              showAttachmentButton
            />
          </div>
        </div>
      </main>

      {/* Component Showcase Section */}
      <aside className="hidden w-96 flex-col border-l border-border overflow-y-auto lg:flex">
        <div className="border-b border-border p-4">
          <h2 className="text-sm font-semibold">Component Showcase</h2>
          <p className="text-xs text-muted-foreground">Enterprise UI Components</p>
        </div>
        
        <div className="space-y-6 p-4">
          {/* Avatars */}
          <section>
            <h3 className="mb-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">Avatars</h3>
            <div className="flex items-center gap-3">
              <AvatarWithPresence src={undefined} fallback="A" presenceStatus="online" size="sm" />
              <AvatarWithPresence src={undefined} fallback="B" presenceStatus="away" />
              <AvatarWithPresence src={undefined} fallback="C" presenceStatus="busy" size="lg" />
              <AvatarWithPresence src={undefined} fallback="D" presenceStatus="offline" size="xl" />
            </div>
          </section>

          {/* Message Status */}
          <section>
            <h3 className="mb-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">Message Status</h3>
            <div className="flex items-center gap-3">
              <MessageStatus status="sending" />
              <MessageStatus status="sent" />
              <MessageStatus status="delivered" />
              <MessageStatus status="read" />
              <MessageStatus status="failed" />
            </div>
          </section>

          {/* Unread Badges */}
          <section>
            <h3 className="mb-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">Unread Indicators</h3>
            <div className="flex items-center gap-3">
              <UnreadDot />
              <UnreadBadge count={3} />
              <UnreadBadge count={99} maxCount={99} variant="mention" />
            </div>
          </section>

          {/* Timestamps */}
          <section>
            <h3 className="mb-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">Timestamps</h3>
            <div className="flex flex-col gap-1">
              <Timestamp date={Date.now()} />
              <Timestamp date={Date.now() - 1000 * 60 * 30} />
              <Timestamp date={Date.now() - 1000 * 60 * 60 * 5} />
              <Timestamp date={Date.now() - 1000 * 60 * 60 * 24 * 3} format="absolute" />
            </div>
          </section>

          {/* Typing Indicator */}
          <section>
            <h3 className="mb-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">Typing Indicator</h3>
            <TypingIndicator userCount={2} />
          </section>

          {/* Read Receipts */}
          <section>
            <h3 className="mb-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">Read Receipts</h3>
            <ReadReceipts
              readers={[
                { id: "1", name: "Alice", readAt: new Date() },
                { id: "2", name: "Bob", readAt: new Date() },
                { id: "3", name: "Carol", readAt: new Date() },
              ]}
            />
          </section>
        </div>
      </aside>
    </div>
  )
}
