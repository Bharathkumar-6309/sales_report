import {
  SidebarProvider,
  Sidebar,
  SidebarInset,
} from '@/components/ui/sidebar';
import { SidebarNav } from '@/components/layout/sidebar-nav';
import { Header } from '@/components/layout/header';

import {
  getSalesData,
  processDataForCharts,
  createDataSummary,
} from '@/lib/data';
import type { ProcessedChartData } from '@/lib/types';
import SummaryCard from '@/components/dashboard/summary-card';
import { Filters } from '@/components/dashboard/filters';
import MonthlySalesChart from '@/components/dashboard/monthly-sales-chart';
import CategoryPerformanceChart from '@/components/dashboard/category-performance-chart';
import RegionRevenueChart from '@/components/dashboard/region-revenue-chart';
import BestSellingProductsTable from '@/components/dashboard/best-selling-products-table';
import AiInsights from '@/components/dashboard/ai-insights';

import { DollarSign, Package, ShoppingCart, Users } from 'lucide-react';

export default function Home() {
  const salesData = getSalesData();
  const {
    summary,
    monthlySales,
    categoryPerformance,
    regionRevenue,
    bestSellingProducts,
    filterOptions,
  }: ProcessedChartData = processDataForCharts(salesData);
  const dataSummaryForAI = createDataSummary({
    summary,
    monthlySales,
    categoryPerformance,
    regionRevenue,
    bestSellingProducts,
  });

  return (
    <SidebarProvider>
      <div className="flex min-h-screen bg-background">
        <Sidebar className="border-r">
          <SidebarNav />
        </Sidebar>
        <SidebarInset>
          <Header />
          <main className="flex-1 space-y-4 p-4 pt-6 md:p-8">
            <div className="flex flex-col justify-between space-y-2 md:flex-row md:items-center">
              <h2 className="font-headline text-3xl font-bold tracking-tight">
                Dashboard
              </h2>
              <Filters
                years={filterOptions.years}
                categories={filterOptions.categories}
                regions={filterOptions.regions}
              />
            </div>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              <SummaryCard
                title="Total Revenue"
                value={summary.totalRevenue}
                icon={<DollarSign />}
                change={summary.revenueChange}
                isCurrency
              />
              <SummaryCard
                title="Total Sales"
                value={summary.totalSales}
                icon={<ShoppingCart />}
                change={summary.salesChange}
              />
              <SummaryCard
                title="Total Products Sold"
                value={summary.totalQuantity}
                icon={<Package />}
                change={summary.quantityChange}
              />
              <SummaryCard
                title="Active Users"
                value={2350}
                icon={<Users />}
                change="+5.2% from last month"
              />
            </div>

            <div className="grid grid-cols-1 gap-4 lg:grid-cols-7">
              <div className="lg:col-span-4">
                <MonthlySalesChart data={monthlySales} />
              </div>
              <div className="lg:col-span-3">
                <CategoryPerformanceChart data={categoryPerformance} />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
              <RegionRevenueChart data={regionRevenue} />
              <BestSellingProductsTable data={bestSellingProducts} />
            </div>

            <AiInsights salesDataSummary={dataSummaryForAI} />
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
