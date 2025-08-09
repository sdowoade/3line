import { AppLayout } from "@/components/layout/app-layout"
import { SettingsContent } from "@/components/settings/settings-content"
import { UserRolesForm } from "@/components/settings/user-roles-form"
import { UserRolesTable } from "@/components/settings/user-roles-table"

export default function SettingsPage() {
  return (
    <AppLayout>
      <SettingsContent defaultTab="roles">
        <div className="space-y-8">
          <UserRolesForm />
          <UserRolesTable />
        </div>
      </SettingsContent>
    </AppLayout>
  )
}
