"use client"

import { useState } from "react"
import { Sidebar } from "./sidebar"

interface AppLayoutProps {
  children: React.ReactNode
}

export function AppLayout({ children }: AppLayoutProps) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)

  return (
    <div className="min-h-screen lg:flex bg-gray-50">
      <Sidebar 
        isOpen={isSidebarOpen} 
        onToggle={() => setIsSidebarOpen(!isSidebarOpen)} 
      />

      <div className="lg:pl-0 overflow-y-auto h-screen scrollbar-hide">
        <main className="min-h-screen">
          {children}
        </main>
      </div>
    </div>
  )
}
