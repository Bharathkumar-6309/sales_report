export type SaleCategory = 'Electronics' | 'Apparel' | 'Home Goods' | 'Books';
export type SaleRegion = 'North' | 'South' | 'East' | 'West';

export type Sale = {
  id: string;
  productName: string;
  category: SaleCategory;
  region: SaleRegion;
  date: string; // ISO 8601 format: "YYYY-MM-DD"
  salesAmount: number;
  quantitySold: number;
};

export type SummaryData = {
  totalRevenue: number;
  totalSales: number;
  totalQuantity: number;
  revenueChange: string;
  salesChange: string;
  quantityChange: string;
};

export type MonthlySales = {
  month: string;
  revenue: number;
};

export type CategoryPerformance = {
  category: SaleCategory;
  revenue: number;
};

export type RegionRevenue = {
  region: SaleRegion;
  revenue: number;
};

export type BestSellingProduct = {
  productName: string;
  quantitySold: number;
  revenue: number;
};

export type FilterOptions = {
  years: string[];
  categories: SaleCategory[];
  regions: SaleRegion[];
};

export type ProcessedChartData = {
  summary: SummaryData;
  monthlySales: MonthlySales[];
  categoryPerformance: CategoryPerformance[];
  regionRevenue: RegionRevenue[];
  bestSellingProducts: BestSellingProduct[];
  filterOptions: FilterOptions;
};
