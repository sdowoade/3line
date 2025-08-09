"use client"

import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"

const settingsTabs = [
  { value: "my-details", label: "My details" },
  { value: "profile", label: "Profile" },
  { value: "password", label: "Password" },
  { value: "team", label: "Team" },
  { value: "plan", label: "Plan" },
  { value: "roles", label: "Roles" },
  { value: "notifications", label: "Notifications" },
  { value: "integrations", label: "Integrations" },
  { value: "api", label: "API" }
]

interface SettingsContentProps {
  children: React.ReactNode
  defaultTab?: string
}

export function SettingsContent({ children, defaultTab = "roles" }: SettingsContentProps) {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="px-6 py-8 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-semibold text-gray-900">Settings</h1>
          <p className="mt-1 text-gray-500">Manage your team and preferences here.</p>
        </div>

        <Tabs defaultValue={defaultTab} className="space-y-8">
          <div className="hidden lg:block">
            <TabsList className="grid w-full grid-cols-9 bg-white border border-gray-200 p-1 shadow-sm">
              {settingsTabs.map((tab) => (
                <TabsTrigger
                  key={tab.value}
                  value={tab.value}
                  className="data-[state=active]:bg-gray-50 data-[state=active]:text-gray-900 data-[state=active]:shadow-none"
                >
                  {tab.label}
                </TabsTrigger>
              ))}
            </TabsList>
          </div>

          <div className="lg:hidden">
            <div className="overflow-x-auto">
              <TabsList className="flex min-w-max gap-1 p-1 bg-white border border-gray-200 rounded-lg shadow-sm h-auto">
                {settingsTabs.map((tab) => (
                  <TabsTrigger
                    key={tab.value}
                    value={tab.value}
                    className="whitespace-nowrap px-3 py-2 text-sm font-medium data-[state=active]:bg-gray-50 data-[state=active]:text-gray-900 data-[state=active]:shadow-none"
                  >
                    {tab.label}
                  </TabsTrigger>
                ))}
              </TabsList>
            </div>
          </div>

          <TabsContent value="roles" className="space-y-6">
            {children}
          </TabsContent>

          {/* Placeholder content for other tabs */}
          {settingsTabs.filter(tab => tab.value !== "roles").map((tab) => (
            <TabsContent key={tab.value} value={tab.value} className="space-y-6">
              <div className="rounded-lg border border-gray-200 bg-white p-6">
                <h2 className="text-lg font-medium text-gray-900">{tab.label}</h2>
                <p className="mt-1 text-sm text-gray-500">
                  {tab.label} settings will be implemented here.
                </p>
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </div>
  )
}
