# Dashboard Implementation Guide

## Overview

This is a production-ready Next.js 14 dashboard application built with:
- **Next.js 14** (App Router)
- **Supabase** (Auth + Database)
- **Tailwind CSS** (Styling)
- **TypeScript** (Type Safety)
- **Lucide React** (Icons)

## Project Structure

```
code/
├── app/
│   ├── dashboard/
│   │   ├── layout.tsx          # Protected dashboard layout with sidebar & navbar
│   │   ├── page.tsx            # Main dashboard page
│   │   ├── product/page.tsx    # Products page
│   │   ├── analytics/page.tsx  # Sales analytics page
│   │   ├── income/page.tsx     # Income tracking page
│   │   ├── profile/page.tsx    # User profile page
│   │   └── settings/page.tsx   # Settings page
│   ├── auth/                   # Authentication pages (existing)
│   ├── layout.tsx              # Root layout with theme provider
│   └── globals.css             # Global styles with Figma design colors
│
├── components/
│   └── dashboard/
│       ├── sidebar.tsx         # Desktop sidebar navigation
│       ├── mobile-sidebar.tsx  # Mobile sidebar with drawer
│       ├── top-navigation.tsx  # Header with search & user menu
│       ├── metric-card.tsx     # KPI metric cards
│       ├── sales-chart.tsx     # Area chart with gradient
│       ├── progress-chart.tsx  # Circular progress indicator
│       ├── popular-products.tsx # Product list
│       ├── promo-card.tsx      # Promotional banner
│       └── index.ts            # Barrel exports
│
├── lib/
│   ├── types/
│   │   └── dashboard.ts        # TypeScript interfaces
│   ├── actions/
│   │   └── dashboard.ts        # Server actions & data fetching
│   └── supabase/               # Supabase client utilities
│
├── tailwind.config.ts          # Tailwind with design system colors
└── app/globals.css             # CSS variables from Figma design
```

## Design System

### Colors (from Figma)

All colors are defined as CSS variables in `app/globals.css`:

```css
--bg-primary: #FFFFFF
--bg-tertiary: #F8F8F9
--brand-primary-400: #A280FF (Purple)
--brand-primary-50: #F5F2FF (Light Purple)
--text-placeholder: #CED4DA (Gray)
--brand-gray-200: #E8E8E8
--brand-gray-700: #8C8C8C
--text-secondary: #6C757D
--brand-orange-50: #FFFBEA (Light Orange)
--brand-orange-400: #FFB91B (Orange)
--text-primary: #212529 (Dark)
--brand-red-50: #FFF2F1 (Light Red)
--brand-red-400: #FF6C64 (Red)
```

### Typography

- **Font**: Inter (via Google Fonts)
- **Font weights**: 400, 500, 600, 700
- **Line heights**: Based on Figma specifications

## Key Components

### 1. Sidebar (`components/dashboard/sidebar.tsx`)
- Desktop-only navigation menu
- 5 main navigation items with active state
- Theme toggle (Light/Dark)
- Settings menu
- Responsive on mobile (hidden via `hidden lg:block`)

### 2. Mobile Sidebar (`components/dashboard/mobile-sidebar.tsx`)
- Drawer-based navigation for mobile
- Same navigation items as desktop
- Toggle button in top-left
- Overlay when open
- Responsive only on mobile (`lg:hidden`)

### 3. TopNavigation (`components/dashboard/top-navigation.tsx`)
- Search bar with placeholder
- Message & notification icons
- User profile dropdown
- Fixed positioning for easy access

### 4. MetricCard (`components/dashboard/metric-card.tsx`)
- Displays KPI metrics (Sales, Transactions, Customers, Products)
- Icon with color-coded background
- Trend badge (up/down with percentage)
- Responsive and reusable

### 5. SalesChart (`components/dashboard/sales-chart.tsx`)
- Interactive area chart with gradient fill
- 7-day sales data visualization
- Y-axis labels ($500-$0)
- X-axis labels (Sun-Sat)
- Tooltip with specific data point

### 6. ProgressChart (`components/dashboard/progress-chart.tsx`)
- Circular progress indicator (SVG-based)
- Shows target sales percentage
- Responsive and centered
- "See Details" button below

### 7. PopularProducts (`components/dashboard/popular-products.tsx`)
- Displays top 4 products
- Product image thumbnail
- Trend indicator
- "See More" button for expansion

### 8. PromoCard (`components/dashboard/promo-card.tsx`)
- Promotional banner
- "How to use?" messaging
- Gradient background
- Icons and messaging

## Authentication & Security

### Protected Routes
All dashboard routes are protected by:
1. **Server-side authentication check** in `app/dashboard/layout.tsx`
2. **Redirect to login** if user not authenticated
3. **Supabase session management** via SSR client

### Implementation
```typescript
const { data: { user } } = await supabase.auth.getUser();
if (!user) redirect("/auth/login");
```

## Data Management

### Server Actions (`lib/actions/dashboard.ts`)

Currently uses mock data. To integrate with Supabase:

1. **Create Supabase Tables** (see comments in `dashboard.ts`)
2. **Replace mock data** with actual queries:
   ```typescript
   const { data: metrics } = await supabase
     .from('metrics')
     .select('*');
   ```
3. **Enable Row Level Security** for data protection
4. **Create RLS Policies** for authenticated users

### Data Types (`lib/types/dashboard.ts`)
- `MetricData` - KPI metrics structure
- `ChartDataPoint` - Chart data points
- `Product` - Product information
- `DashboardData` - Complete dashboard data
- `User` - User information

## Responsive Design

### Breakpoints Used
- **Mobile**: Base (< 640px)
- **Tablet**: sm: 640px, md: 768px
- **Desktop**: lg: 1024px, xl: 1280px

### Responsive Layout
- **Mobile**: Single column, mobile sidebar drawer
- **Tablet**: 2-column grid for metrics
- **Desktop**: 3-column grid with sidebar + proper spacing

## Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Set Up Environment Variables
Create `.env.local`:
```
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your_anon_key
```

### 3. Run Development Server
```bash
npm run dev
```

Visit `http://localhost:3000/dashboard`

### 4. Create Supabase Tables (Optional)
Use the SQL provided in `lib/actions/dashboard.ts` to create:
- `metrics` table
- `products` table
- `sales_data` table

### 5. Replace Mock Data
Update `getDashboardData()` in `lib/actions/dashboard.ts` with real Supabase queries.

## Customization

### Adding New Navigation Items
Edit `components/dashboard/sidebar.tsx`:
```typescript
const navigation = [
  { name: "New Item", href: "/dashboard/new-item", icon: NewIcon },
  // ...
];
```

### Changing Colors
Update CSS variables in `app/globals.css`:
```css
--brand-primary-400: #YOUR_COLOR;
```

### Modifying Chart Data
Update `getDashboardData()` in `lib/actions/dashboard.ts` to fetch from Supabase.

## Performance Optimizations

1. **Server Components by Default** - Dashboard layout uses server components
2. **Image Optimization** - Uses Next.js Image component
3. **CSS Variables** - Minimal CSS with Tailwind
4. **Code Splitting** - Components are modular and lazy-loadable
5. **Responsive Images** - Sidebar logo and product images are responsive

## Browser Support

- Chrome/Edge: Latest 2 versions
- Firefox: Latest 2 versions
- Safari: Latest 2 versions
- Mobile browsers: iOS Safari 12+, Chrome for Android

## Known Limitations

1. **Mock Data** - Uses placeholder data until Supabase integration
2. **Chart Interactivity** - SVG charts are static (consider adding Chart.js/Recharts for interactivity)
3. **Mobile Optimization** - Some components may need fine-tuning on very small screens

## Next Steps

1. ✅ Design system implementation
2. ✅ Component library creation
3. ✅ Layout structure
4. ⏳ Supabase table creation
5. ⏳ Replace mock data with real queries
6. ⏳ Add more pages (Products, Analytics, etc.)
7. ⏳ Implement real-time subscriptions
8. ⏳ Add export/reporting features
9. ⏳ Mobile app version (React Native)

## Troubleshooting

### Dashboard not showing after login
- Check that user is authenticated: `await supabase.auth.getUser()`
- Verify redirect logic in `app/dashboard/layout.tsx`
- Check browser console for errors

### Styling issues
- Ensure Tailwind CSS is properly configured
- Check CSS variables are defined in `app/globals.css`
- Clear Next.js cache: `rm -rf .next && npm run dev`

### Images not loading
- Verify image URLs in `lib/actions/dashboard.ts`
- Check Image component is properly imported from `next/image`
- Ensure Next.js image optimization is configured

## Support & Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Supabase Documentation](https://supabase.com/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [TypeScript Documentation](https://www.typescriptlang.org/docs)
