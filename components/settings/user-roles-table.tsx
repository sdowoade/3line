"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { 
  DownloadCloud as Download, 
  ChevronDown, 
  Check,
  Loader2
} from "lucide-react"
import { userRolesApi, type UserRole } from "@/lib/api/user-roles"

export function UserRolesTable() {
  const [userRoles, setUserRoles] = useState<UserRole[]>([])
  const [selectedRoles, setSelectedRoles] = useState<string[]>([])
  const [sortField, setSortField] = useState<string>("name")
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("asc")
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchUserRoles = async () => {
    try {
      setIsLoading(true)
      const response = await userRolesApi.getUserRoles({
        sortBy: sortField,
        sortOrder: sortDirection
      })
      
      if (response.success) {
        setUserRoles(response.data)
      } else {
        setError(response.error || 'Failed to fetch user roles')
      }
    } catch (err) {
      setError('Failed to fetch user roles')
      console.error('Error fetching user roles:', err)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchUserRoles()
  }, [sortField, sortDirection])

  const handleSelectAll = (checked: boolean) => {
    setSelectedRoles(checked ? userRoles.map(role => role.id) : [])
  }

  const handleSelectRole = (roleId: string, checked: boolean | string) => {
    setSelectedRoles(prev => 
      checked 
        ? [...prev, roleId]
        : prev.filter(id => id !== roleId)
    )
  }

  const handleSort = (field: string) => {
    if (sortField === field) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc")
    } else {
      setSortField(field)
      setSortDirection("asc")
    }
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short', 
      day: 'numeric'
    })
  }

  const AvatarGroup = ({ avatars, count }: { avatars: string[], count: number }) => (
    <div className="flex -space-x-2">
      {avatars.slice(0, 5).map((avatar, index) => (
        <img
          key={index}
          src={avatar}
          alt={`User ${index + 1}`}
          className="inline-block h-6 w-6 rounded-full ring-2 ring-white object-cover"
        />
      ))}
      {count > 5 && (
        <div className="flex h-6 w-6 items-center justify-center rounded-full bg-gray-100 text-xs font-medium text-gray-600 ring-2 ring-white">
          +{count - 5}
        </div>
      )}
    </div>
  )

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="h-8 w-8 animate-spin text-gray-400" />
        <span className="ml-2 text-gray-500">Loading user roles...</span>
      </div>
    )
  }

  if (error) {
    return (
      <div className="rounded-lg border border-red-200 bg-red-50 p-6">
        <h3 className="text-sm font-medium text-red-800">Error loading user roles</h3>
        <p className="mt-1 text-sm text-red-700">{error}</p>
        <Button 
          variant="outline" 
          size="sm" 
          className="mt-3"
          onClick={fetchUserRoles}
        >
          Try again
        </Button>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h2 className="text-lg font-medium text-gray-900">User Roles</h2>
        <Button variant="outline" size="sm" className="gap-2">
          <Download className="h-4 w-4" />
          Download all
        </Button>
      </div>

      <div className="sm:block overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm">
        <Table>
          <TableHeader>
            <TableRow className="bg-gray-50">
              <TableHead className="w-12">
                <Checkbox
                  checked={selectedRoles.length === userRoles.length && userRoles.length > 0}
                  onCheckedChange={handleSelectAll}
                />
              </TableHead>
              <TableHead className="cursor-pointer" onClick={() => handleSort("name")}>
                <div className="flex items-center gap-1">
                  Name
                  <ChevronDown className={`h-4 w-4 transition-transform ${
                    sortField === "name" && sortDirection === "desc" ? "rotate-180" : ""
                  }`} />
                </div>
              </TableHead>
              <TableHead className="hidden lg:table-cell">Type</TableHead>
              <TableHead className="cursor-pointer" onClick={() => handleSort("dateCreated")}>
                <div className="flex items-center gap-1">
                  Date Created
                  <ChevronDown className={`h-4 w-4 transition-transform ${
                    sortField === "dateCreated" && sortDirection === "desc" ? "rotate-180" : ""
                  }`} />
                </div>
              </TableHead>
              <TableHead className="hidden lg:table-cell">Status</TableHead>
              <TableHead className="hidden xl:table-cell">Role users</TableHead>
              <TableHead className="hidden md:table-cell w-12"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {userRoles.map((role) => (
              <TableRow key={role.id}>
                <TableCell>
                  <Checkbox
                    checked={selectedRoles.includes(role.id)}
                    onCheckedChange={(checked) => handleSelectRole(role.id, checked)}
                  />
                </TableCell>
                <TableCell className="font-medium text-gray-900">
                  {role.name}
                </TableCell>
                <TableCell className="hidden lg:table-cell">
                  <span className="text-sm text-gray-500">{role.type}</span>
                </TableCell>
                <TableCell>
                  <span className="text-sm text-gray-500">{formatDate(role.dateCreated)}</span>
                </TableCell>
                <TableCell className="hidden lg:table-cell">
                  <Badge
                    variant={role.status === "Active" ? "success" : "warning"}
                    className={`gap-1 ${
                      role.status === "Active" 
                        ? "bg-green-50 text-green-700 border-green-200" 
                        : "bg-orange-50 text-orange-700 border-orange-200"
                    }`}
                  >
                    {role.status === "Active" && <Check className="h-3 w-3" />}
                    {role.status}
                  </Badge>
                </TableCell>
                <TableCell className="hidden xl:table-cell">
                  <AvatarGroup avatars={role.roleUsers.avatars} count={role.roleUsers.count} />
                </TableCell>
                <TableCell className="hidden md:table-cell">
                  <Button variant="ghost" size="icon">
                    <Download className="h-4 w-4" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
