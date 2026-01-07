export type MetricTrend = "up" | "down";

export interface MetricData {
  id: string;
  title: string;
  value: string | number;
  icon: "wallet" | "paper" | "users" | "bag";
  trend: MetricTrend;
  trendValue: string;
}

export interface ChartDataPoint {
  day: string;
  value: number;
}

export interface Product {
  id: string;
  name: string;
  image: string;
  trend: MetricTrend;
  trendValue: string;
}

export interface DashboardData {
  metrics: MetricData[];
  chartData: ChartDataPoint[];
  targetSales: number;
  popularProducts: Product[];
}

export interface User {
  id: string;
  name: string;
  avatar?: string;
  email: string;
}
