"use server";

import { DashboardData } from "@/lib/types/dashboard";

/**
 * Fetch dashboard data from Supabase
 * This is a placeholder - replace with actual Supabase queries when tables are created
 */
export async function getDashboardData(): Promise<DashboardData> {
  // TODO: Replace with actual Supabase queries
  // Example:
  // const supabase = await createClient();
  // const { data: metrics } = await supabase.from('metrics').select('*');
  // const { data: products } = await supabase.from('products').select('*').order('sales', { ascending: false }).limit(4);
  
  // Mock data for now - replace with real data from Supabase
  return {
    metrics: [
      {
        id: "1",
        title: "Total Sales",
        value: "$612,000",
        icon: "wallet",
        trend: "up",
        trendValue: "16%",
      },
      {
        id: "2",
        title: "Total Transaction",
        value: "4,724",
        icon: "paper",
        trend: "down",
        trendValue: "16%",
      },
      {
        id: "3",
        title: "Total Customer",
        value: "2,512",
        icon: "users",
        trend: "down",
        trendValue: "16%",
      },
      {
        id: "4",
        title: "Total Product",
        value: "124",
        icon: "bag",
        trend: "up",
        trendValue: "16%",
      },
    ],
    chartData: [
      { day: "Sun", value: 153 },
      { day: "Mon", value: 247 },
      { day: "Tue", value: 176 },
      { day: "Wed", value: 340 },
      { day: "Thu", value: 280 },
      { day: "Fri", value: 194 },
      { day: "Sat", value: 210 },
    ],
    targetSales: 50,
    popularProducts: [
      {
        id: "1",
        name: "FundFlex - Finance Management UI Kit",
        image: "https://api.builder.io/api/v1/image/assets/TEMP/6587d9ea6e1c12e8592a77959f50ae6e8c72cc44?width=104",
        trend: "up",
        trendValue: "16%",
      },
      {
        id: "2",
        name: "Rently - Rental App UI Kit",
        image: "https://api.builder.io/api/v1/image/assets/TEMP/1a6b22e7269c4de7b016e163e00ba5ba6db58efb?width=104",
        trend: "up",
        trendValue: "16%",
      },
      {
        id: "3",
        name: "Taskly - Task Management App UI Kit",
        image: "https://api.builder.io/api/v1/image/assets/TEMP/90994ac367d4cddf3ff3aac39d264fa32880ff59?width=104",
        trend: "up",
        trendValue: "16%",
      },
      {
        id: "4",
        name: "Dashboard UI Kit",
        image: "https://api.builder.io/api/v1/image/assets/TEMP/a8e995bb4ae9852da35f2880f3b63b3a0ced48ca?width=104",
        trend: "up",
        trendValue: "16%",
      },
    ],
  };
}

/**
 * Example of how to create Supabase tables for this dashboard:
 * 
 * -- Metrics table
 * create table metrics (
 *   id uuid primary key default uuid_generate_v4(),
 *   title text not null,
 *   value text not null,
 *   icon text not null,
 *   trend text not null,
 *   trend_value text not null,
 *   created_at timestamp with time zone default timezone('utc'::text, now()) not null,
 *   updated_at timestamp with time zone default timezone('utc'::text, now()) not null
 * );
 * 
 * -- Products table
 * create table products (
 *   id uuid primary key default uuid_generate_v4(),
 *   name text not null,
 *   image text not null,
 *   sales integer default 0,
 *   trend text not null,
 *   trend_value text not null,
 *   created_at timestamp with time zone default timezone('utc'::text, now()) not null,
 *   updated_at timestamp with time zone default timezone('utc'::text, now()) not null
 * );
 * 
 * -- Sales data table
 * create table sales_data (
 *   id uuid primary key default uuid_generate_v4(),
 *   day text not null,
 *   value integer not null,
 *   date date not null,
 *   created_at timestamp with time zone default timezone('utc'::text, now()) not null
 * );
 * 
 * -- Enable Row Level Security (RLS)
 * alter table metrics enable row level security;
 * alter table products enable row level security;
 * alter table sales_data enable row level security;
 * 
 * -- Create policies (example for authenticated users)
 * create policy "Users can view metrics"
 *   on metrics for select
 *   using (auth.role() = 'authenticated');
 * 
 * create policy "Users can view products"
 *   on products for select
 *   using (auth.role() = 'authenticated');
 * 
 * create policy "Users can view sales data"
 *   on sales_data for select
 *   using (auth.role() = 'authenticated');
 */
