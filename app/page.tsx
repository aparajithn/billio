import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="text-2xl font-bold text-blue-600">Billio</div>
            <div className="space-x-4">
              <Link href="/login">
                <Button variant="outline">Sign In</Button>
              </Link>
              <Link href="/signup">
                <Button>Start Free Trial</Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center space-y-8">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight">
            Stop wasting 40 hours a month
            <br />
            <span className="text-blue-600">on billing</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Billio automatically creates invoices from your work in Asana, GitHub, and more.
            Multi-currency. Multi-tax. One click.
          </p>
          <div className="flex justify-center space-x-4">
            <Link href="/signup">
              <Button size="lg" className="text-lg px-8 py-6">
                Start 14-Day Free Trial
              </Button>
            </Link>
            <Link href="#features">
              <Button size="lg" variant="outline" className="text-lg px-8 py-6">
                Learn More
              </Button>
            </Link>
          </div>
          <p className="text-sm text-gray-500">
            No credit card required • 14-day free trial • Cancel anytime
          </p>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900">
            Everything you need to bill clients
          </h2>
          <p className="text-gray-600 mt-4">
            Connect once, invoice forever
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <Card>
            <CardHeader>
              <div className="text-4xl mb-4">🔗</div>
              <CardTitle>Automatic Integration</CardTitle>
              <CardDescription>
                Connect Asana, GitHub, Clickup, Jira, Notion, and more
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600">
                One-time OAuth setup pulls all completed work automatically. No manual time tracking required.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="text-4xl mb-4">💰</div>
              <CardTitle>Multi-Currency Support</CardTitle>
              <CardDescription>
                Bill clients in USD, EUR, GBP, and more
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600">
                Automatic exchange rates or lock in custom rates. Handle international clients with ease.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="text-4xl mb-4">📊</div>
              <CardTitle>Smart Tax Handling</CardTitle>
              <CardDescription>
                US sales tax, EU VAT, or custom rates
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600">
                Configurable tax rules per client. Stay compliant across jurisdictions.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="text-4xl mb-4">📄</div>
              <CardTitle>Professional PDFs</CardTitle>
              <CardDescription>
                Beautiful, compliant invoice templates
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600">
                Generate polished PDFs with custom branding. Email directly to clients.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="text-4xl mb-4">⚡</div>
              <CardTitle>Fast Setup</CardTitle>
              <CardDescription>
                Up and running in under 5 minutes
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600">
                Connect tools, add clients, create your first invoice. No training required.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="text-4xl mb-4">💸</div>
              <CardTitle>Never Underbill</CardTitle>
              <CardDescription>
                Capture all billable work automatically
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600">
                Recover the 10-15% revenue lost to manual time tracking gaps.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900">Simple Pricing</h2>
          <p className="text-gray-600 mt-4">One price, unlimited everything</p>
        </div>

        <div className="max-w-lg mx-auto">
          <Card className="border-2 border-blue-500">
            <CardHeader className="text-center">
              <CardTitle className="text-3xl">$49/month</CardTitle>
              <CardDescription>Everything included</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                <li className="flex items-center">
                  <span className="text-green-500 mr-2">✓</span>
                  Up to 5 team members
                </li>
                <li className="flex items-center">
                  <span className="text-green-500 mr-2">✓</span>
                  Unlimited clients
                </li>
                <li className="flex items-center">
                  <span className="text-green-500 mr-2">✓</span>
                  Unlimited invoices
                </li>
                <li className="flex items-center">
                  <span className="text-green-500 mr-2">✓</span>
                  All integrations
                </li>
                <li className="flex items-center">
                  <span className="text-green-500 mr-2">✓</span>
                  Multi-currency & tax support
                </li>
                <li className="flex items-center">
                  <span className="text-green-500 mr-2">✓</span>
                  Email support
                </li>
              </ul>
              <Link href="/signup">
                <Button className="w-full mt-6" size="lg">
                  Start Free Trial
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center text-gray-600">
            <p className="text-lg font-bold text-gray-900 mb-2">Billio</p>
            <p>© 2026 Billio. All rights reserved.</p>
            <div className="mt-4 space-x-6">
              <Link href="/login" className="hover:text-blue-600">
                Sign In
              </Link>
              <Link href="/signup" className="hover:text-blue-600">
                Sign Up
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
