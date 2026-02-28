'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

type Integration = {
  id: string
  tool_name: string
  workspace_id: string | null
  created_at: string
}

export default function IntegrationsPage() {
  const [integrations, setIntegrations] = useState<Integration[]>([])
  const [loading, setLoading] = useState(true)
  const supabase = createClient()

  useEffect(() => {
    fetchIntegrations()
  }, [])

  const fetchIntegrations = async () => {
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return

    const { data } = await supabase
      .from('integrations')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false })

    setIntegrations(data || [])
    setLoading(false)
  }

  const handleConnect = (tool: string) => {
    // In a real implementation, this would redirect to OAuth
    alert(`OAuth for ${tool} not configured yet. This would redirect to ${tool}'s OAuth page.`)
  }

  const handleDisconnect = async (id: string) => {
    const { error } = await supabase
      .from('integrations')
      .delete()
      .eq('id', id)

    if (!error) {
      fetchIntegrations()
    }
  }

  const tools = [
    {
      name: 'Asana',
      description: 'Connect to Asana to pull tasks and time tracking data',
      icon: '📋',
      supported: true,
    },
    {
      name: 'GitHub',
      description: 'Import commits and pull requests from GitHub repositories',
      icon: '🐙',
      supported: true,
    },
    {
      name: 'Clickup',
      description: 'Sync tasks and time entries from Clickup',
      icon: '✅',
      supported: false,
    },
    {
      name: 'Jira',
      description: 'Pull issues and work logs from Jira',
      icon: '🎯',
      supported: false,
    },
  ]

  const isConnected = (toolName: string) => {
    return integrations.some(
      (i) => i.tool_name.toLowerCase() === toolName.toLowerCase()
    )
  }

  if (loading) {
    return <div>Loading...</div>
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Integrations</h1>
        <p className="text-gray-600 mt-2">
          Connect your project management tools to automatically track billable work
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {tools.map((tool) => {
          const connected = isConnected(tool.name)
          const integration = integrations.find(
            (i) => i.tool_name.toLowerCase() === tool.name.toLowerCase()
          )

          return (
            <Card key={tool.name}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-3">
                    <span className="text-3xl">{tool.icon}</span>
                    <div>
                      <CardTitle>{tool.name}</CardTitle>
                      {!tool.supported && (
                        <Badge variant="secondary" className="mt-1">
                          Coming Soon
                        </Badge>
                      )}
                      {connected && (
                        <Badge className="mt-1 bg-green-500">Connected</Badge>
                      )}
                    </div>
                  </div>
                </div>
                <CardDescription>{tool.description}</CardDescription>
              </CardHeader>
              <CardContent>
                {connected ? (
                  <div className="space-y-2">
                    <p className="text-sm text-gray-600">
                      Connected on {new Date(integration!.created_at).toLocaleDateString()}
                    </p>
                    <Button
                      variant="outline"
                      onClick={() => handleDisconnect(integration!.id)}
                      className="w-full"
                    >
                      Disconnect
                    </Button>
                  </div>
                ) : (
                  <Button
                    onClick={() => handleConnect(tool.name)}
                    className="w-full"
                    disabled={!tool.supported}
                  >
                    Connect {tool.name}
                  </Button>
                )}
              </CardContent>
            </Card>
          )
        })}
      </div>

      {integrations.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Sync Status</CardTitle>
            <CardDescription>
              Your integrations are syncing automatically every hour
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {integrations.map((integration) => (
                <div
                  key={integration.id}
                  className="flex items-center justify-between p-3 bg-gray-50 rounded"
                >
                  <div>
                    <p className="font-medium capitalize">{integration.tool_name}</p>
                    <p className="text-sm text-gray-600">
                      Last synced: {new Date(integration.created_at).toLocaleString()}
                    </p>
                  </div>
                  <Badge variant="secondary">Active</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
