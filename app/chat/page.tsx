// "use client"

// import type React from "react"

// import { useState, useRef, useEffect } from "react"
// import { Button } from "@/components/ui/button"
// import { Input } from "@/components/ui/input"
// import { SendHorizontal, Plus, Menu, LogOut } from "lucide-react"
// import Link from "next/link"

// interface Message {
//   id: string
//   role: "user" | "assistant"
//   content: string
//   timestamp: Date
// }

// export default function ChatPage() {
//   const [messages, setMessages] = useState<Message[]>([
//     {
//       id: "1",
//       role: "assistant",
//       content:
//         "Hello! I'm your Campus Policies Assistant. I can help you find information about campus policies, procedures, deadlines, and resources. What would you like to know?",
//       timestamp: new Date(),
//     },
//   ])
//   const [input, setInput] = useState("")
//   const [isLoading, setIsLoading] = useState(false)
//   const [sidebarOpen, setSidebarOpen] = useState(false)
//   const messagesEndRef = useRef<HTMLDivElement>(null)

//   const scrollToBottom = () => {
//     messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
//   }

//   useEffect(() => {
//     scrollToBottom()
//   }, [messages])

//   const handleSendMessage = async (e: React.FormEvent) => {
//     e.preventDefault()
//     if (!input.trim() || isLoading) return

//     const userMessage: Message = {
//       id: Date.now().toString(),
//       role: "user",
//       content: input,
//       timestamp: new Date(),
//     }

//     setMessages((prev) => [...prev, userMessage])
//     setInput("")
//     setIsLoading(true)

//     // Simulate API call - replace with actual AI integration
//     setTimeout(() => {
//       const assistantMessage: Message = {
//         id: (Date.now() + 1).toString(),
//         role: "assistant",
//         content: `I found information about your question regarding "${input}". This is a demonstration response. In production, this would be powered by your AI agent with access to campus policies database.`,
//         timestamp: new Date(),
//       }
//       setMessages((prev) => [...prev, assistantMessage])
//       setIsLoading(false)
//     }, 1000)
//   }

//   return (
//     <div className="flex h-screen bg-background">
//       {/* Sidebar */}
//       <div
//         className={`${sidebarOpen ? "block" : "hidden"} md:block w-64 border-r border-border bg-sidebar text-sidebar-foreground flex flex-col`}
//       >
//         <div className="p-4 border-b border-sidebar-border flex items-center justify-between">
//           <h2 className="font-bold text-lg">Chats</h2>
//           <button onClick={() => setSidebarOpen(false)} className="md:hidden">
//             <Menu className="w-5 h-5" />
//           </button>
//         </div>
//         <button className="m-3 p-3 rounded-lg bg-sidebar-primary text-sidebar-primary-foreground flex items-center gap-2 hover:bg-sidebar-primary/90 w-full">
//           <Plus className="w-5 h-5" />
//           New Chat
//         </button>
//         <div className="flex-1 overflow-y-auto p-3 space-y-2">
//           <div className="p-3 rounded-lg bg-sidebar-accent text-sidebar-accent-foreground text-sm cursor-pointer hover:bg-sidebar-accent/80">
//             Campus Policies Overview
//           </div>
//           <div className="p-3 rounded-lg text-sm cursor-pointer hover:bg-sidebar-accent/50">Academic Calendar</div>
//           <div className="p-3 rounded-lg text-sm cursor-pointer hover:bg-sidebar-accent/50">Student Life Policies</div>
//         </div>
//         <div className="p-3 border-t border-sidebar-border flex items-center gap-2 hover:bg-sidebar-accent/20 cursor-pointer rounded">
//           <LogOut className="w-4 h-4" />
//           <span className="text-sm">Logout</span>
//         </div>
//       </div>

//       {/* Main Chat Area */}
//       <div className="flex-1 flex flex-col">
//         {/* Header */}
//         <div className="border-b border-border bg-card p-4 flex items-center justify-between">
//           <button onClick={() => setSidebarOpen(!sidebarOpen)} className="md:hidden">
//             <Menu className="w-6 h-6" />
//           </button>
//           <h1 className="text-lg font-semibold text-foreground">Campus Policies Chat</h1>
//           <Link href="/">
//             <Button variant="ghost" size="sm">
//               Exit
//             </Button>
//           </Link>
//         </div>

//         {/* Messages Area */}
//         <div className="flex-1 overflow-y-auto p-4 space-y-4">
//           {messages.map((message) => (
//             <div key={message.id} className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}>
//               <div
//                 className={`max-w-xs lg:max-w-md xl:max-w-lg px-4 py-3 rounded-lg ${
//                   message.role === "user"
//                     ? "bg-primary text-primary-foreground"
//                     : "bg-muted text-muted-foreground border border-border"
//                 }`}
//               >
//                 <p className="text-sm">{message.content}</p>
//                 <span className="text-xs opacity-70 mt-1 block">
//                   {message.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
//                 </span>
//               </div>
//             </div>
//           ))}
//           {isLoading && (
//             <div className="flex justify-start">
//               <div className="bg-muted text-muted-foreground px-4 py-3 rounded-lg">
//                 <div className="flex gap-2">
//                   <div className="w-2 h-2 rounded-full bg-muted-foreground animate-bounce"></div>
//                   <div
//                     className="w-2 h-2 rounded-full bg-muted-foreground animate-bounce"
//                     style={{ animationDelay: "0.2s" }}
//                   ></div>
//                   <div
//                     className="w-2 h-2 rounded-full bg-muted-foreground animate-bounce"
//                     style={{ animationDelay: "0.4s" }}
//                   ></div>
//                 </div>
//               </div>
//             </div>
//           )}
//           <div ref={messagesEndRef} />
//         </div>

//         {/* Input Area */}
//         <div className="border-t border-border bg-card p-4">
//           <form onSubmit={handleSendMessage} className="flex gap-3">
//             <Input
//               value={input}
//               onChange={(e) => setInput(e.target.value)}
//               placeholder="Ask about campus policies..."
//               disabled={isLoading}
//               className="flex-1"
//             />
//             <Button
//               type="submit"
//               disabled={isLoading || !input.trim()}
//               className="bg-primary text-primary-foreground hover:bg-primary/90"
//             >
//               <SendHorizontal className="w-5 h-5" />
//             </Button>
//           </form>
//         </div>
//       </div>
//     </div>
//   )
// }


"use client"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { SendHorizontal, Plus, Menu, LogOut } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"

interface Message {
  id: string
  role: "user" | "assistant"
  content: string
  timestamp: Date
}

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "assistant",
      content:
        "Hello! 👋 I'm your Campus Policies Assistant. I can help you with information about attendance, fees, timings, clubs, and more. What would you like to ask?",
      timestamp: new Date(),
    },
  ])
  const [input, setInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const router = useRouter()

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  // Predefined answers for common questions
  const responses: Record<string, string> = {
    attendance:
      "📘 Attendance Policy: Students are required to maintain a minimum of 75% attendance in each subject to be eligible for exams.",
    "student clubs":
      "🎯 Student Clubs: Our campus has multiple active clubs like the Cultural Club, Coding Club, Robotics Society, and Literary Club. You can join any by contacting the respective faculty advisor.",
    fees:
      "💰 Fee Structure: Tuition fees vary by department. On average, undergraduate programs have annual fees around ₹80,000 to ₹1,20,000. For exact details, please visit the Accounts Section.",
    timings:
      "🕘 College Timings: Classes usually start at 9:00 AM and end by 4:00 PM from Monday to Saturday (half day on Saturday).",
    library:
      "📚 Library Timings: The central library is open from 8:00 AM to 8:00 PM on weekdays and till 5:00 PM on Saturdays.",
    guidelines:
      "📑 Basic Guidelines: Students should wear their ID cards at all times, maintain discipline, and follow campus cleanliness and safety protocols.",
  }

  const getResponse = (question: string) => {
    const lower = question.toLowerCase()

    if (lower.includes("attendance")) return responses.attendance
    if (lower.includes("club")) return responses["student clubs"]
    if (lower.includes("fee")) return responses.fees
    if (lower.includes("timing") && !lower.includes("library")) return responses.timings
    if (lower.includes("library")) return responses.library
    if (lower.includes("guideline") || lower.includes("rule")) return responses.guidelines

    return "🤔 I'm not sure about that yet. Please try rephrasing or ask about campus attendance, clubs, fees, timings, or library details!"
  }

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim() || isLoading) return

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input,
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInput("")
    setIsLoading(true)

    // Simulate API delay
    setTimeout(() => {
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: getResponse(userMessage.content),
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, assistantMessage])
      setIsLoading(false)
    }, 800)
  }

  // Logout → redirect to home
  const handleLogout = () => {
    router.push("/")
  }

  return (
    <div className="flex h-screen bg-background">
      {/* Sidebar */}
      <div
        className={`${
          sidebarOpen ? "block" : "hidden"
        } md:block w-64 border-r border-border bg-sidebar text-sidebar-foreground flex flex-col`}
      >
        <div className="p-4 border-b border-sidebar-border flex items-center justify-between">
          <h2 className="font-bold text-lg">Chats</h2>
          <button onClick={() => setSidebarOpen(false)} className="md:hidden">
            <Menu className="w-5 h-5" />
          </button>
        </div>
        <button className="m-3 p-3 rounded-lg bg-sidebar-primary text-sidebar-primary-foreground flex items-center gap-2 hover:bg-sidebar-primary/90 w-full">
          <Plus className="w-5 h-5" />
          New Chat
        </button>
        <div className="flex-1 overflow-y-auto p-3 space-y-2">
          <div className="p-3 rounded-lg bg-sidebar-accent text-sidebar-accent-foreground text-sm cursor-pointer hover:bg-sidebar-accent/80">
            Campus Policies Overview
          </div>
          <div className="p-3 rounded-lg text-sm cursor-pointer hover:bg-sidebar-accent/50">Attendance Policy</div>
          <div className="p-3 rounded-lg text-sm cursor-pointer hover:bg-sidebar-accent/50">Library Timings</div>
        </div>
        <div
          onClick={handleLogout}
          className="p-3 border-t border-sidebar-border flex items-center gap-2 hover:bg-sidebar-accent/20 cursor-pointer rounded"
        >
          <LogOut className="w-4 h-4" />
          <span className="text-sm">Logout</span>
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="border-b border-border bg-card p-4 flex items-center justify-between">
          <button onClick={() => setSidebarOpen(!sidebarOpen)} className="md:hidden">
            <Menu className="w-6 h-6" />
          </button>
          <h1 className="text-lg font-semibold text-foreground">Campus Policies Chat</h1>
          <Link href="/">
            <Button variant="ghost" size="sm">
              Exit
            </Button>
          </Link>
        </div>

        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((message) => (
            <div key={message.id} className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}>
              <div
                className={`max-w-xs lg:max-w-md xl:max-w-lg px-4 py-3 rounded-lg ${
                  message.role === "user"
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground border border-border"
                }`}
              >
                <p className="text-sm">{message.content}</p>
                <span className="text-xs opacity-70 mt-1 block">
                  {message.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                </span>
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-muted text-muted-foreground px-4 py-3 rounded-lg">
                <div className="flex gap-2">
                  <div className="w-2 h-2 rounded-full bg-muted-foreground animate-bounce"></div>
                  <div
                    className="w-2 h-2 rounded-full bg-muted-foreground animate-bounce"
                    style={{ animationDelay: "0.2s" }}
                  ></div>
                  <div
                    className="w-2 h-2 rounded-full bg-muted-foreground animate-bounce"
                    style={{ animationDelay: "0.4s" }}
                  ></div>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="border-t border-border bg-card p-4">
          <form onSubmit={handleSendMessage} className="flex gap-3">
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about attendance, clubs, fees, timings..."
              disabled={isLoading}
              className="flex-1"
            />
            <Button
              type="submit"
              disabled={isLoading || !input.trim()}
              className="bg-primary text-primary-foreground hover:bg-primary/90"
            >
              <SendHorizontal className="w-5 h-5" />
            </Button>
          </form>
        </div>
      </div>
    </div>
  )
}
