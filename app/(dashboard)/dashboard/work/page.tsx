'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import Link from 'next/link'

type WorkItem = {
  id: string
  source_tool: string
  title: string
  description: string | null
  completed_at: string | null
  duration_hours: number
  billable: boolean
  client_id: string | null
  clients: { name: string } | null
}

export default function WorkPage() {
  const [workItems, setWorkItems] = useState<WorkItem[]>([])
  const [loading, setLoading] = useState(true)
  const supabase = createClient()

  useEffect(() => {
    fetchWorkItems()
  }, [])

  const fetchWorkItems = async () => {
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return

    const { data } = await supabase
      .from('work_items')
      .select('*, clients(name)')
      .eq('user_id', user.id)
      .order('completed_at', { ascending: false })

    setWorkItems(data || [])
    setLoading(false)
  }

  const unbilledWork = workItems.filter((item) => item.billable && !item.client_id)
  const billedWork = workItems.filter((item) => item.client_id)

  const totalUnbilledHours = unbilledWork.reduce(
    (sum, item) => sum + Number(item.duration_hours),
    0
  )

  if (loading) {
    return <div>Loading...</div>
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Work Items</h1>
        <p className="text-gray-600 mt-2">
          View and manage work aggregated from your connected tools
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium text-gray-600">
              Total Work Items
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{workItems.length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium text-gray-600">
              Unbilled Items
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{unbilledWork.length}</div>
            <p className="text-sm text-gray-500 mt-1">
              {totalUnbilledHours.toFixed(1)} hours
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium text-gray-600">
              Billed Items
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{billedWork.length}</div>
          </CardContent>
        </Card>
      </div>

      {workItems.length === 0 ? (
        <Card>
          <CardHeader>
            <CardTitle>No work items yet</CardTitle>
            <CardDescription>
              Connect your project management tools to start tracking work
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Link href="/dashboard/integrations">
              <Button>Connect Tools</Button>
            </Link>
          </CardContent>
        </Card>
      ) : (
        <>
          {unbilledWork.length > 0 && (
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Unbilled Work</CardTitle>
                    <CardDescription>
                      {unbilledWork.length} items ({totalUnbilledHours.toFixed(1)} hours)
                    </CardDescription>
                  </div>
                  <Link href="/dashboard/invoices/new">
                    <Button>Create Invoice</Button>
                  </Link>
                </div>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Source</TableHead>
                      <TableHead>Title</TableHead>
                      <TableHead>Completed</TableHead>
                      <TableHead className="text-right">Hours</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {unbilledWork.slice(0, 10).map((item) => (
                      <TableRow key={item.id}>
                        <TableCell>
                          <Badge variant="secondary" className="capitalize">
                            {item.source_tool}
                          </Badge>
                        </TableCell>
                        <TableCell className="font-medium">{item.title}</TableCell>
                        <TableCell>
                          {item.completed_at
                            ? new Date(item.completed_at).toLocaleDateString()
                            : 'In Progress'}
                        </TableCell>
                        <TableCell className="text-right">
                          {Number(item.duration_hours).toFixed(1)}h
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
                {unbilledWork.length > 10 && (
                  <p className="text-sm text-gray-500 mt-4 text-center">
                    Showing 10 of {unbilledWork.length} unbilled items
                  </p>
                )}
              </CardContent>
            </Card>
          )}

          {billedWork.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle>Billed Work</CardTitle>
                <CardDescription>
                  Work items that have been invoiced
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Source</TableHead>
                      <TableHead>Title</TableHead>
                      <TableHead>Client</TableHead>
                      <TableHead className="text-right">Hours</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {billedWork.slice(0, 10).map((item) => (
                      <TableRow key={item.id}>
                        <TableCell>
                          <Badge variant="secondary" className="capitalize">
                            {item.source_tool}
                          </Badge>
                        </TableCell>
                        <TableCell className="font-medium">{item.title}</TableCell>
                        <TableCell>{item.clients?.name || 'Unknown'}</TableCell>
                        <TableCell className="text-right">
                          {Number(item.duration_hours).toFixed(1)}h
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          )}
        </>
      )}
    </div>
  )
}
