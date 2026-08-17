"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { useAuthStore, useDataStore, useUIStore } from "@/store"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Send, MessageSquare, User } from "lucide-react"

export default function MessagesPage() {
  const { user } = useAuthStore()
  const { conversations, addMessage } = useDataStore()
  const [activeConversation, setActiveConversation] = useState(conversations[0]?.id || "")
  const [newMessage, setNewMessage] = useState("")

  const conversation = conversations.find((c) => c.id === activeConversation)

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault()
    if (!newMessage.trim() || !conversation) return

    const message = {
      id: `m${Date.now()}`,
      senderId: user?.id || "",
      receiverId: conversation.participantId,
      content: newMessage,
      timestamp: new Date().toISOString(),
      read: false,
    }
    addMessage(conversation.id, message)
    setNewMessage("")
  }

  return (
    <div>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold text-navy-900 mb-2">الرسائل</h1>
        <p className="text-navy-500 mb-8">تواصل مع العيادة والأطباء</p>
      </motion.div>

      <Card className="overflow-hidden">
        <div className="grid lg:grid-cols-3 h-[600px]">
          {/* Conversations List */}
          <div className="border-l border-navy-100 overflow-y-auto">
            <div className="p-4 border-b border-navy-100">
              <h3 className="font-bold text-navy-900">المحادثات</h3>
            </div>
            {conversations.map((conv) => (
              <button
                key={conv.id}
                onClick={() => setActiveConversation(conv.id)}
                className={`w-full flex items-center gap-3 p-4 text-right transition-colors ${
                  activeConversation === conv.id ? "bg-medical-50 border-l-2 border-l-medical-600" : "hover:bg-navy-50"
                }`}
              >
                <div className="w-10 h-10 bg-medical-100 rounded-full flex items-center justify-center shrink-0">
                  <User className="w-5 h-5 text-medical-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-navy-900 text-sm truncate">{conv.participantName}</p>
                  <p className="text-xs text-navy-500 truncate">{conv.lastMessage}</p>
                </div>
                {conv.unreadCount > 0 && (
                  <span className="w-5 h-5 bg-medical-600 text-white rounded-full text-xs flex items-center justify-center">
                    {conv.unreadCount}
                  </span>
                )}
              </button>
            ))}
          </div>

          {/* Chat Area */}
          <div className="lg:col-span-2 flex flex-col">
            {conversation ? (
              <>
                <div className="p-4 border-b border-navy-100 flex items-center gap-3">
                  <div className="w-10 h-10 bg-medical-100 rounded-full flex items-center justify-center">
                    <User className="w-5 h-5 text-medical-600" />
                  </div>
                  <div>
                    <p className="font-bold text-navy-900">{conversation.participantName}</p>
                    <p className="text-xs text-success-600">متصل الآن</p>
                  </div>
                </div>

                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                  {conversation.messages.map((msg) => {
                    const isMe = msg.senderId === user?.id
                    return (
                      <motion.div
                        key={msg.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={`flex ${isMe ? "justify-start" : "justify-end"}`}
                      >
                        <div className={`max-w-[70%] px-4 py-3 rounded-2xl ${
                          isMe
                            ? "bg-medical-600 text-white rounded-tr-none"
                            : "bg-navy-100 text-navy-900 rounded-tl-none"
                        }`}>
                          <p className="text-sm">{msg.content}</p>
                          <p className={`text-xs mt-1 ${isMe ? "text-medical-200" : "text-navy-400"}`}>
                            {new Date(msg.timestamp).toLocaleTimeString("ar-EG", { hour: "2-digit", minute: "2-digit" })}
                          </p>
                        </div>
                      </motion.div>
                    )
                  })}
                </div>

                <form onSubmit={handleSend} className="p-4 border-t border-navy-100 flex gap-2">
                  <Input
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    placeholder="اكتب رسالتك..."
                    className="flex-1"
                  />
                  <Button type="submit" size="sm">
                    <Send className="w-4 h-4" />
                  </Button>
                </form>
              </>
            ) : (
              <div className="flex-1 flex items-center justify-center">
                <div className="text-center">
                  <MessageSquare className="w-16 h-16 text-navy-300 mx-auto mb-4" />
                  <p className="text-navy-500">اختر محادثة للبدء</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </Card>
    </div>
  )
}
