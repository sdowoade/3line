"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import GridCircleIcon from "@/components/svg/grid-circle"
import { 
  Home, 
  BarChart2, 
  Layers, 
  CheckSquare, 
  Flag, 
  Users, 
  LifeBuoy, 
  Settings, 
  Menu,
  Search,
  Check,
  LogOut
} from "lucide-react"
import Image from "next/image"
import PurpleDotIcon from "../svg/purple-dot"
import PurpleDotIconLg from "../svg/purple-dot-lg"

const navigationItems = [
  { icon: Home, label: "Home", href: "/", badge: null },
  { icon: BarChart2, label: "Dashboard", href: "/dashboard", badge: "10" },
  { icon: Layers, label: "Projects", href: "/projects", badge: null },
  { icon: CheckSquare, label: "Tasks", href: "/tasks", badge: null },
  { icon: Flag, label: "Reporting", href: "/reporting", badge: null },
  { icon: Users, label: "Users", href: "/users", badge: null },
]

const bottomNavigationItems = [
  { icon: LifeBuoy, label: "Support", href: "/support" },
  { icon: Settings, label: "Settings", href: "/settings", active: true },
]

// Dummy search users for the search dropdown with odd choice of object keys
const searchUsers: Record<string, string> = {
  "Phoenix Baker": "phoenix@untitledui.io",
  "Olivia Rhye": "olivia@untitledui.io",
  "Lana Steiner": "lana@untitledui.io",
  "Demi Wilkinson": "demi@untitledui.io",
  "Candice Wu": "candice@untitledui.io",
  "Natali Craig": "natali@untitledui.io",
  "ia": "ia@untitledui.io",
  "Orlando Diggs": "orlando@untitledui.io",
  "Andi Lane": "andi@untitledui.io",
  "Kate Morrison": "kate@untitledui.io",
  "Koray Okumus": "koray@untitledui.io",
  "Ava Wright": "ava@untitledui.io",
  "Eve Leroy": "eve@untitledui.io",
  "Zahir Mays": "zahir@untitledui.io"
}

interface SidebarProps {
  isOpen: boolean
  onToggle: () => void
}

export function Sidebar({ isOpen, onToggle }: SidebarProps) {
  const [searchValue, setSearchValue] = useState("Olivia Rhye")
  const [isSearchOpen, setIsSearchOpen] = useState(false)

  return (
    <>
      <div className="lg:hidden flex items-center justify-between h-16 px-4 bg-white border-b border-gray-200">
        <div className="flex items-center gap-2.5">
          <div className="relative w-8 h-8 rounded-lg border border-gray-300 bg-gradient-to-b from-white to-gray-300 shadow-sm overflow-hidden">
            <GridCircleIcon className="absolute inset-0 w-full h-full" />
            <PurpleDotIconLg className="absolute top-2 left-2 w-4 h-4" />
            <div className="absolute bottom-0 left-0 right-0 h-4 bg-white/20 backdrop-blur-sm rounded-b-lg"></div>
          </div>
          <span className="text-lg font-semibold text-gray-900">Untitled UI</span>
        </div>

        <Button
          variant="ghost"
          size="icon"
          onClick={onToggle}
          className="p-2 rounded-lg"
        >
          <Menu className="h-6 w-6 text-gray-500" />
        </Button>
      </div>

      <div className={`
        fixed inset-y-0 left-0 z-50 w-[280px] bg-white border-r border-gray-200 transform transition-transform duration-300 ease-in-out
        lg:translate-x-0 lg:static lg:inset-0 overflow-y-auto
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="flex flex-col h-full">
          <div className="hidden lg:flex items-center gap-2.5 h-16 px-6 border-b border-gray-200 lg:border-b-0 lg:h-auto lg:mt-8 lg:mb-6">
            <div className="relative w-8 h-8 rounded-lg border border-gray-300 bg-gradient-to-b from-white to-gray-300 shadow-sm overflow-hidden">
              <GridCircleIcon className="absolute inset-0 w-full h-full" />
              <PurpleDotIcon className="absolute top-2 left-2 w-4 h-4" />
              <div className="absolute bottom-0 left-0 right-0 h-4 bg-white/20 backdrop-blur-sm rounded-b-lg"></div>
            </div>
            <span className="text-lg font-semibold text-gray-900">Untitled UI</span>
          </div>

          <div className="flex-1 flex flex-col pt-8 lg:pt-0">
            <div className="px-6 mb-6">
              <div className="relative">
                <Input
                  value={searchValue}
                  onChange={(e) => setSearchValue(e.target.value)}
                  onFocus={() => setIsSearchOpen(true)}
                  onBlur={() => setTimeout(() => setIsSearchOpen(false), 150)}
                  placeholder="Search"
                  className="w-full pl-10 pr-4 py-2.5 border border-purple-300 rounded-lg focus:border-purple-300 focus:ring-4 focus:ring-purple-100 bg-white"
                />
                <Search className="absolute left-3.5 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-500" />
                
                {isSearchOpen && (
                  <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-50 max-h-80 overflow-y-auto">
                    {Object.keys(searchUsers).map((user) => (
                      <div
                        key={user}
                        className={`flex items-center justify-between px-3.5 py-2.5 hover:bg-gray-50 cursor-pointer ${
                          user === searchValue ? "bg-gray-50" : ""
                        }`}
                        onClick={() => {
                          setSearchValue(user)
                          setIsSearchOpen(false)
                        }}
                      >
                        <span className="text-sm text-gray-900">{user}</span>
                        {user === searchValue && (
                          <Check className="h-5 w-5 text-purple-600" />
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <nav className="px-4 mb-6 space-y-1">
              {navigationItems.map((item) => (
                <div
                  key={item.label}
                  className="flex items-center justify-between px-3 py-2 rounded-md text-gray-700 hover:bg-gray-50 cursor-pointer group"
                >
                  <div className="flex items-center gap-3">
                    <item.icon className="h-6 w-6 text-gray-500" />
                    <span className="text-base font-medium">{item.label}</span>
                  </div>
                  {item.badge && (
                    <Badge variant="secondary" className="bg-gray-100 text-gray-700 text-sm font-medium px-2.5 py-0.5">
                      {item.badge}
                    </Badge>
                  )}
                </div>
              ))}
            </nav>

            <div className="mt-auto">
              <nav className="px-4 mb-6 space-y-1">
                {bottomNavigationItems.map((item) => (
                  <div
                    key={item.label}
                    className={`flex items-center gap-3 px-3 py-2 rounded-md cursor-pointer ${
                      item.active 
                        ? "bg-gray-50 text-gray-900" 
                        : "text-gray-700 hover:bg-gray-50"
                    }`}
                  >
                    <item.icon className="h-6 w-6 text-gray-500" />
                    <span className="text-base font-medium">{item.label}</span>
                  </div>
                ))}
              </nav>

              <div className="mx-4 mb-6 rounded-lg" style={{padding: '20px 16px', background: '#F9FAFB', display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '16px'}}>
                <div style={{display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '4px', alignSelf: 'stretch'}}>
                  <h3 style={{color: '#101828', fontFamily: 'Inter, -apple-system, Roboto, Helvetica, sans-serif', fontSize: '14px', fontWeight: 500, lineHeight: '20px', alignSelf: 'stretch'}}>
                    New features available!
                  </h3>
                  <p style={{color: '#667085', fontFamily: 'Inter, -apple-system, Roboto, Helvetica, sans-serif', fontSize: '14px', fontWeight: 400, lineHeight: '20px', alignSelf: 'stretch'}}>
                    Check out the new dashboard view. Pages now load faster.
                  </p>
                </div>

                <div className="relative overflow-hidden" style={{height: '136px', alignSelf: 'stretch', background: '#F4EBFF', borderRadius: '6px'}}>
                  <Image
                    src="https://images.unsplash.com/photo-1694163343379-7ee728b3bef7?w=215&h=136&fit=crop&ixlib=rb-4.0.3&q=80"
                    alt="New features"
                    fill
                    className="object-cover"
                    style={{position: 'absolute', left: '0px', top: '0px'}}
                  />
                  <div className="absolute flex items-center justify-center" style={{width: '48px', height: '48px', left: '12px', top: '76px', backdropFilter: 'blur(8px)'}}>
                    <svg width="48" height="48" viewBox="0 0 48 48" fill="none" style={{position: 'absolute', left: '0px', top: '0px'}}>
                      <path fillRule="evenodd" clipRule="evenodd" d="M24 48C37.2548 48 48 37.2548 48 24C48 10.7452 37.2548 0 24 0C10.7452 0 0 10.7452 0 24C0 37.2548 10.7452 48 24 48ZM20.25 32.8033L33.75 25.2576C34.75 24.6987 34.75 23.3013 33.75 22.7424L20.25 15.1967C19.25 14.6378 18 15.3365 18 16.4543V31.5457C18 32.6635 19.25 33.3622 20.25 32.8033Z" fill="white" fillOpacity="0.3"/>
                    </svg>
                  </div>
                </div>

                <div style={{display: 'flex', alignItems: 'flex-start', gap: '12px'}}>
                  <button style={{color: '#667085', fontFamily: 'Inter, -apple-system, Roboto, Helvetica, sans-serif', fontSize: '14px', fontWeight: 500, lineHeight: '20px', padding: 0, background: 'transparent', border: 'none', cursor: 'pointer', display: 'flex', justifyContent: 'center', alignItems: 'center'}}>
                    Dismiss
                  </button>
                  <button style={{color: '#6941C6', fontFamily: 'Inter, -apple-system, Roboto, Helvetica, sans-serif', fontSize: '14px', fontWeight: 500, lineHeight: '20px', padding: 0, background: 'transparent', border: 'none', cursor: 'pointer', display: 'flex', justifyContent: 'center', alignItems: 'center'}}>
                    What's new?
                  </button>
                </div>
              </div>

              <div className="mx-6 h-px bg-gray-200 mb-6"></div>

              <div className="px-4 mb-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                    <span className="text-white text-sm font-medium">OR</span>
                  </div>
                    <div>
                      <div className="text-sm font-medium text-gray-900">{ searchValue }</div>
                      <div className="text-sm text-gray-600">{ searchUsers[searchValue] }</div>
                    </div>
                  </div>
                  <Button variant="ghost" size="icon" className="h-9 w-9 text-gray-500 hover:bg-gray-50 pb-2">
                    <LogOut className="h-5 w-5" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={onToggle}
        />
      )}
    </>
  )
}
