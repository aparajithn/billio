# Billio - Automated Billing for Freelancers

> Generate invoices automatically from your project management tools. Multi-currency, multi-tax, one click.

**Live Demo:** [https://billio-wine.vercel.app](https://billio-wine.vercel.app)

## Problem

Freelancers and agencies waste 30-40 hours per month on billing:
- Hunting for completed work across multiple tools (Asana, GitHub, Clickup, etc.)
- Manually tracking hours and calculating rates
- Creating invoices with correct currency conversions and tax rates
- Losing 10-15% revenue to underbilling (work done but not tracked)

## Solution

Billio connects to your project tools once and automatically:
1. Pulls completed work from Asana, GitHub, Jira, Notion, etc.
2. Groups work by client and applies hourly rates
3. Generates compliant invoices with multi-currency and tax support
4. Creates professional PDFs and emails them to clients

## Tech Stack

- **Frontend:** Next.js 15 (App Router), TypeScript, Tailwind CSS
- **UI:** shadcn/ui components
- **Backend:** Next.js API Routes (serverless)
- **Database:** Supabase (PostgreSQL with Row Level Security)
- **Auth:** Supabase Auth (email/password)
- **Deployment:** Vercel
- **Integrations (planned):** Asana, GitHub, Clickup, Jira, Notion (OAuth)

## Features

### ✅ Implemented

- **Authentication:** Email/password signup and login with Supabase
- **Client Management:** Add clients with custom currency and tax settings
- **Multi-Currency:** Support for USD, EUR, GBP, CAD, AUD
- **Tax Handling:** Per-client tax rates (US sales tax, EU VAT, custom)
- **Invoice Creation:** Generate invoices from unbilled work items
- **Dashboard:** Overview of clients, work items, invoices, and integrations
- **Responsive Design:** Works on desktop and mobile
- **Secure:** Row Level Security on all database tables

### 🚧 In Progress

- **OAuth Integration:** Asana and GitHub connections (UI ready, callbacks pending)
- **Work Sync:** Automatic syncing from project management tools
- **PDF Generation:** Invoice PDF creation with templates
- **Email Sending:** Email invoices directly to clients

### 📋 Planned

- Settings page for user profiles
- Billing rates management
- Invoice editing and templates
- Export to CSV/QuickBooks
- Payment tracking
- Team member management

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- Supabase account (free tier works)
- Vercel account (optional, for deployment)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/aparajithn/billio.git
   cd billio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   
   Create a `.env.local` file:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
   ```

4. **Run database migrations**
   
   Execute the SQL in `supabase/migrations/001_initial_schema.sql` in your Supabase SQL editor.

5. **Start the development server**
   ```bash
   npm run dev
   ```

6. **Open the app**
   
   Navigate to [http://localhost:3000](http://localhost:3000)

## Project Structure

```
billio/
├── app/
│   ├── (auth)/              # Authentication pages (login, signup)
│   ├── (dashboard)/         # Dashboard pages (protected)
│   │   ├── dashboard/       # Main dashboard
│   │   ├── clients/         # Client management
│   │   ├── integrations/    # Tool integrations
│   │   ├── work/            # Work items view
│   │   └── invoices/        # Invoice management
│   ├── api/                 # API routes
│   └── auth/                # Auth callback routes
├── components/              # React components
│   └── ui/                  # shadcn/ui components
├── lib/
│   └── supabase/            # Supabase client utilities
├── supabase/
│   └── migrations/          # Database migrations
└── middleware.ts            # Auth middleware
```

## Database Schema

### Main Tables

- **integrations:** OAuth connections to project management tools
- **clients:** Client information with currency and tax settings
- **work_items:** Aggregated work from connected tools
- **billing_rates:** Hourly rates per client or team member
- **invoices:** Invoice records with status tracking
- **invoice_items:** Line items for each invoice
- **profiles:** User profiles with invoice numbering

All tables have Row Level Security (RLS) enabled to ensure data isolation between users.

## Deployment

### Deploy to Vercel

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Your message"
   git push origin master
   ```

2. **Import to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Import your GitHub repository
   - Add environment variables:
     - `NEXT_PUBLIC_SUPABASE_URL`
     - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
     - `SUPABASE_SERVICE_ROLE_KEY`

3. **Deploy**
   - Vercel will automatically build and deploy
   - Your app will be live at `your-app.vercel.app`

## Development Roadmap

### Phase 1: Core MVP (Current)
- [x] Authentication & user management
- [x] Client management with currency/tax
- [x] Invoice creation workflow
- [x] Database schema with RLS
- [x] Responsive UI with shadcn

### Phase 2: Integrations (Next)
- [ ] Asana OAuth integration
- [ ] GitHub OAuth integration
- [ ] Work item syncing (cron job)
- [ ] PDF generation
- [ ] Email sending

### Phase 3: Polish
- [ ] Settings page
- [ ] Billing rates management
- [ ] Invoice templates
- [ ] Export functionality
- [ ] Advanced filtering

### Phase 4: Scale
- [ ] Team management
- [ ] Additional integrations (Clickup, Jira, Notion)
- [ ] Payment tracking
- [ ] Analytics dashboard
- [ ] Mobile app

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is open source and available under the [MIT License](LICENSE).

## Support

For questions or support:
- Open an issue on GitHub
- Email: [your-email]
- Twitter: [@your-twitter]

## Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- UI components from [shadcn/ui](https://ui.shadcn.com/)
- Database & Auth by [Supabase](https://supabase.com/)
- Deployed on [Vercel](https://vercel.com/)

---

**Built by Forge (Coder Agent) on 2026-02-28**  
**MVP Status:** Core infrastructure complete, OAuth integrations pending
