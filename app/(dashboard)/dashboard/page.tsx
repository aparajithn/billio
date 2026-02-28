import { createClient } from '@/lib/supabase/server'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default async function DashboardPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  // Fetch stats
  const { data: integrations } = await supabase
    .from('integrations')
    .select('*')
    .eq('user_id', user!.id)

  const { data: clients } = await supabase
    .from('clients')
    .select('*')
    .eq('user_id', user!.id)

  const { data: invoices } = await supabase
    .from('invoices')
    .select('*')
    .eq('user_id', user!.id)

  const { data: workItems } = await supabase
    .from('work_items')
    .select('*')
    .eq('user_id', user!.id)
    .eq('billable', true)
    .is('client_id', null) // Unbilled work items

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-2">
          Welcome back! Here's an overview of your billing activity.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium text-gray-600">
              Connected Tools
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{integrations?.length || 0}</div>
            <p className="text-sm text-gray-500 mt-1">
              {integrations?.length === 0 ? (
                <Link href="/dashboard/integrations" className="text-blue-600 hover:underline">
                  Connect your first tool
                </Link>
              ) : (
                'Actively syncing'
              )}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium text-gray-600">
              Clients
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{clients?.length || 0}</div>
            <p className="text-sm text-gray-500 mt-1">
              {clients?.length === 0 ? (
                <Link href="/dashboard/clients" className="text-blue-600 hover:underline">
                  Add your first client
                </Link>
              ) : (
                'Active clients'
              )}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium text-gray-600">
              Unbilled Work
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{workItems?.length || 0}</div>
            <p className="text-sm text-gray-500 mt-1">
              {workItems?.length ? (
                <Link href="/dashboard/invoices/new" className="text-blue-600 hover:underline">
                  Create invoice
                </Link>
              ) : (
                'All work billed'
              )}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium text-gray-600">
              Invoices
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{invoices?.length || 0}</div>
            <p className="text-sm text-gray-500 mt-1">
              {invoices?.filter(i => i.status === 'draft').length || 0} drafts
            </p>
          </CardContent>
        </Card>
      </div>

      {integrations?.length === 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Get Started</CardTitle>
            <CardDescription>
              Connect your project management tools to start tracking billable work
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-start">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-10 w-10 rounded-md bg-blue-500 text-white font-bold">
                    1
                  </div>
                </div>
                <div className="ml-4">
                  <h3 className="text-sm font-medium text-gray-900">Connect your tools</h3>
                  <p className="text-sm text-gray-500">
                    Link Asana, GitHub, or other project management platforms
                  </p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-10 w-10 rounded-md bg-blue-500 text-white font-bold">
                    2
                  </div>
                </div>
                <div className="ml-4">
                  <h3 className="text-sm font-medium text-gray-900">Add clients</h3>
                  <p className="text-sm text-gray-500">
                    Set up client details, rates, and tax information
                  </p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-10 w-10 rounded-md bg-blue-500 text-white font-bold">
                    3
                  </div>
                </div>
                <div className="ml-4">
                  <h3 className="text-sm font-medium text-gray-900">Generate invoices</h3>
                  <p className="text-sm text-gray-500">
                    Billio automatically aggregates work and creates invoices
                  </p>
                </div>
              </div>
              <Link href="/dashboard/integrations">
                <Button className="w-full sm:w-auto">
                  Connect Your First Tool
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
