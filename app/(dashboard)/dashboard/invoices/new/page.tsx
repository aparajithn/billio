'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { useRouter } from 'next/navigation'

type Client = {
  id: string
  name: string
  currency: string
  tax_rate: number
}

type WorkItem = {
  id: string
  title: string
  duration_hours: number
}

export default function NewInvoicePage() {
  const [clients, setClients] = useState<Client[]>([])
  const [workItems, setWorkItems] = useState<WorkItem[]>([])
  const [selectedClientId, setSelectedClientId] = useState('')
  const [selectedWorkItems, setSelectedWorkItems] = useState<string[]>([])
  const [hourlyRate, setHourlyRate] = useState(100)
  const [dueInDays, setDueInDays] = useState(30)
  const [loading, setLoading] = useState(false)
  const router = useRouter()
  const supabase = createClient()

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return

    const { data: clientsData } = await supabase
      .from('clients')
      .select('id, name, currency, tax_rate')
      .eq('user_id', user.id)

    const { data: workData } = await supabase
      .from('work_items')
      .select('id, title, duration_hours')
      .eq('user_id', user.id)
      .eq('billable', true)
      .is('client_id', null)

    setClients(clientsData || [])
    setWorkItems(workData || [])
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!selectedClientId) return

    setLoading(true)

    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return

    const client = clients.find((c) => c.id === selectedClientId)
    if (!client) return

    // Get selected work items
    const selectedWork = workItems.filter((w) => selectedWorkItems.includes(w.id))

    // Calculate totals
    const subtotal = selectedWork.reduce(
      (sum, item) => sum + Number(item.duration_hours) * hourlyRate,
      0
    )
    const taxAmount = (subtotal * Number(client.tax_rate)) / 100
    const total = subtotal + taxAmount

    // Get next invoice number
    const { data: profile } = await supabase
      .from('profiles')
      .select('invoice_prefix, next_invoice_number')
      .eq('id', user.id)
      .single()

    const invoiceNumber = `${profile?.invoice_prefix || 'INV'}-${profile?.next_invoice_number || 1}`

    const issueDate = new Date().toISOString().split('T')[0]
    const dueDate = new Date(Date.now() + dueInDays * 24 * 60 * 60 * 1000)
      .toISOString()
      .split('T')[0]

    // Create invoice
    const { data: invoice, error: invoiceError } = await supabase
      .from('invoices')
      .insert([
        {
          user_id: user.id,
          client_id: selectedClientId,
          invoice_number: invoiceNumber,
          issue_date: issueDate,
          due_date: dueDate,
          currency: client.currency,
          subtotal,
          tax_amount: taxAmount,
          total,
          status: 'draft',
        },
      ])
      .select()
      .single()

    if (invoiceError || !invoice) {
      alert('Error creating invoice')
      setLoading(false)
      return
    }

    // Create invoice items
    const invoiceItems = selectedWork.map((item) => ({
      invoice_id: invoice.id,
      work_item_id: item.id,
      description: item.title,
      hours: Number(item.duration_hours),
      rate: hourlyRate,
      amount: Number(item.duration_hours) * hourlyRate,
    }))

    const { error: itemsError } = await supabase
      .from('invoice_items')
      .insert(invoiceItems)

    if (!itemsError) {
      // Update work items to mark as billed
      await supabase
        .from('work_items')
        .update({ client_id: selectedClientId })
        .in('id', selectedWorkItems)

      // Update profile invoice number
      await supabase
        .from('profiles')
        .update({ next_invoice_number: (profile?.next_invoice_number || 1) + 1 })
        .eq('id', user.id)

      router.push('/dashboard/invoices')
    } else {
      alert('Error creating invoice items')
    }

    setLoading(false)
  }

  const selectedClient = clients.find((c) => c.id === selectedClientId)
  const selectedWork = workItems.filter((w) => selectedWorkItems.includes(w.id))
  const subtotal = selectedWork.reduce(
    (sum, item) => sum + Number(item.duration_hours) * hourlyRate,
    0
  )
  const taxAmount = selectedClient ? (subtotal * Number(selectedClient.tax_rate)) / 100 : 0
  const total = subtotal + taxAmount

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Create Invoice</h1>
        <p className="text-gray-600 mt-2">Generate an invoice from your unbilled work</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Invoice Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="client">Client</Label>
              <Select value={selectedClientId} onValueChange={setSelectedClientId} required>
                <SelectTrigger>
                  <SelectValue placeholder="Select a client" />
                </SelectTrigger>
                <SelectContent>
                  {clients.map((client) => (
                    <SelectItem key={client.id} value={client.id}>
                      {client.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="hourly_rate">Hourly Rate</Label>
                <Input
                  id="hourly_rate"
                  type="number"
                  value={hourlyRate}
                  onChange={(e) => setHourlyRate(parseFloat(e.target.value))}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="due_days">Due in (days)</Label>
                <Input
                  id="due_days"
                  type="number"
                  value={dueInDays}
                  onChange={(e) => setDueInDays(parseInt(e.target.value))}
                  required
                />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Work Items</CardTitle>
            <CardDescription>
              Select the work items to include in this invoice
            </CardDescription>
          </CardHeader>
          <CardContent>
            {workItems.length === 0 ? (
              <p className="text-gray-500">No unbilled work items available</p>
            ) : (
              <div className="space-y-2">
                {workItems.map((item) => (
                  <label
                    key={item.id}
                    className="flex items-center space-x-3 p-3 border rounded hover:bg-gray-50 cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={selectedWorkItems.includes(item.id)}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setSelectedWorkItems([...selectedWorkItems, item.id])
                        } else {
                          setSelectedWorkItems(selectedWorkItems.filter((id) => id !== item.id))
                        }
                      }}
                      className="h-4 w-4"
                    />
                    <div className="flex-1">
                      <p className="font-medium">{item.title}</p>
                      <p className="text-sm text-gray-500">
                        {Number(item.duration_hours).toFixed(1)} hours × ${hourlyRate} = $
                        {(Number(item.duration_hours) * hourlyRate).toFixed(2)}
                      </p>
                    </div>
                  </label>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {selectedWorkItems.length > 0 && selectedClient && (
          <Card>
            <CardHeader>
              <CardTitle>Invoice Summary</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-600">Subtotal:</span>
                  <span className="font-medium">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">
                    Tax ({selectedClient.tax_rate}%):
                  </span>
                  <span className="font-medium">${taxAmount.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-lg font-bold border-t pt-2">
                  <span>Total:</span>
                  <span>
                    {selectedClient.currency} ${total.toFixed(2)}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        <div className="flex justify-end space-x-4">
          <Button
            type="button"
            variant="outline"
            onClick={() => router.back()}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            disabled={loading || !selectedClientId || selectedWorkItems.length === 0}
          >
            {loading ? 'Creating...' : 'Create Invoice'}
          </Button>
        </div>
      </form>
    </div>
  )
}
