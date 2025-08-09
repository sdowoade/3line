"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Mail, Users, Plus, Check, Loader2 } from "lucide-react"
import { userRolesApi, type ActiveRole } from "@/lib/api/user-roles"

export function UserRolesForm() {
  const [selectedEmail, setSelectedEmail] = useState("alternative")
  const [activeRoles, setActiveRoles] = useState<ActiveRole[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [isSaving, setIsSaving] = useState(false)

  const fetchActiveRoles = async () => {
    try {
      setIsLoading(true)
      const response = await userRolesApi.getActiveRoles()
      
      if (response.success) {
        setActiveRoles(response.data)
      } else {
        setError(response.error || 'Failed to fetch active roles')
      }
    } catch (err) {
      setError('Failed to fetch active roles')
      console.error('Error fetching active roles:', err)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchActiveRoles()
  }, [])

  const toggleRole = async (roleId: string) => {
    const updatedRoles = activeRoles.map(role => 
      role.id === roleId 
        ? { ...role, isSelected: !role.isSelected }
        : role
    )
    
    setActiveRoles(updatedRoles)
    
    try {
      setIsSaving(true)
      const response = await userRolesApi.updateActiveRoles(updatedRoles)
      
      if (!response.success) {
        setActiveRoles(activeRoles)
        setError(response.error || 'Failed to update active roles')
      }
    } catch (err) {
      setActiveRoles(activeRoles)
      setError('Failed to update active roles')
      console.error('Error updating active roles:', err)
    } finally {
      setIsSaving(false)
    }
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="h-8 w-8 animate-spin text-gray-400" />
        <span className="ml-2 text-gray-500">Loading roles...</span>
      </div>
    )
  }

  if (error) {
    return (
      <div className="rounded-lg border border-red-200 bg-red-50 p-6">
        <h3 className="text-sm font-medium text-red-800">Error loading roles</h3>
        <p className="mt-1 text-sm text-red-700">{error}</p>
        <Button 
          variant="outline" 
          size="sm" 
          className="mt-3"
          onClick={fetchActiveRoles}
        >
          Try again
        </Button>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-lg font-medium text-gray-900">User Roles</h2>
        <p className="mt-1 text-sm text-gray-500">Update your roles details and information.</p>
        <div className="mt-5 border-t border-gray-200"></div>
      </div>

      <div className="space-y-6">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <h3 className="text-sm font-medium text-gray-700">Connected email</h3>
            <p className="mt-1 text-sm text-gray-500">Select role account</p>
          </div>
          
          <div className="lg:col-span-9">
            <RadioGroup value={selectedEmail} onValueChange={setSelectedEmail} className="space-y-4">
              <div className="flex items-start space-x-3">
                <RadioGroupItem value="account" id="account" className="mt-1" />
                <div className="flex-1">
                  <Label htmlFor="account" className="text-sm font-medium text-gray-700">
                    My account email
                  </Label>
                  <p className="text-sm text-gray-500">olivia@untitledui.com</p>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <RadioGroupItem value="alternative" id="alternative" />
                  <Label htmlFor="alternative" className="text-sm font-medium text-gray-700">
                    An alternative email
                  </Label>
                </div>
                
                {selectedEmail === "alternative" && (
                  <div className="ml-6">
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                      <Input
                        type="email"
                        placeholder="billing@untitledui.com"
                        value="billing@untitledui.com"
                        className="pl-10"
                        readOnly
                      />
                    </div>
                  </div>
                )}
              </div>
            </RadioGroup>
          </div>
        </div>

        <div className="border-t border-gray-200"></div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <h3 className="text-sm font-medium text-gray-700">Active Role</h3>
            <p className="mt-1 text-sm text-gray-500">Select active role available to the user.</p>
          </div>
          
          <div className="lg:col-span-9">
            <div className="space-y-3">
              {activeRoles.map((role) => (
                <div
                  key={role.id}
                  className={`relative flex items-start space-x-3 rounded-lg border p-4 transition-colors ${
                    role.isSelected 
                      ? "border-purple-200 bg-purple-50" 
                      : "border-gray-200 bg-white"
                  }`}
                >
                  <div className="flex h-8 w-12 items-center justify-center rounded border border-gray-200 bg-white">
                    <Users className="h-4 w-4 text-gray-400" />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="space-y-2">
                      <div>
                        <h4 className={`text-sm font-medium ${
                          role.variant === "primary" ? "text-purple-700" : "text-gray-700"
                        }`}>
                          {role.name}
                        </h4>
                        <p className={`text-sm ${
                          role.variant === "primary" ? "text-purple-600" : "text-gray-500"
                        }`}>
                          {role.description}
                        </p>
                      </div>
                      
                      <div className="flex items-center space-x-3">
                        <Button 
                          variant="link" 
                          size="sm" 
                          className={`h-auto p-0 text-xs ${
                            role.variant === "primary" ? "text-purple-600" : "text-gray-500"
                          }`}
                        >
                          Set as default
                        </Button>
                        <Button variant="link" size="sm" className="h-auto p-0 text-xs text-purple-600">
                          Edit
                        </Button>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex-shrink-0">
                    <button
                      onClick={() => toggleRole(role.id)}
                      disabled={isSaving}
                      className={`flex h-4 w-4 items-center justify-center rounded border transition-colors ${
                        role.isSelected
                          ? "border-purple-600 bg-purple-600 text-white"
                          : "border-gray-300 bg-white hover:border-gray-400"
                      } ${isSaving ? "opacity-50 cursor-not-allowed" : ""}`}
                    >
                      {role.isSelected && <Check className="h-3 w-3" />}
                    </button>
                  </div>
                </div>
              ))}
            </div>
            
            <Button variant="link" size="sm" className="mt-4 h-auto p-0 text-sm text-gray-500 hover:text-gray-700">
              <Plus className="mr-2 h-4 w-4" />
              Add role to user
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
