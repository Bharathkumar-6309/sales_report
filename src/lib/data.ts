import type {
  Sale,
  SaleCategory,
  SaleRegion,
  ProcessedChartData,
} from './types';
import { formatCurrency, formatNumber } from './utils';

const CATEGORIES: SaleCategory[] = [
  'Electronics',
  'Apparel',
  'Home Goods',
  'Books',
];
const REGIONS: SaleRegion[] = ['North', 'South', 'East', 'West'];
const PRODUCTS = {
  Electronics: ['Laptop', 'Smartphone', 'Headphones', 'Tablet'],
  Apparel: ['T-Shirt', 'Jeans', 'Jacket', 'Sneakers'],
  'Home Goods': ['Sofa', 'Lamp', 'Cookware Set', 'Towel Set'],
  Books: ['Sci-Fi Novel', 'Cookbook', 'History Book', 'Biography'],
};

// Function to generate random sales data
function generateSalesData(recordCount: number): Sale[] {
  const data: Sale[] = [];
  const today = new Date();
  for (let i = 0; i < recordCount; i++) {
    const category = CATEGORIES[Math.floor(Math.random() * CATEGORIES.length)];
    const product =
      PRODUCTS[category][Math.floor(Math.random() * PRODUCTS[category].length)];
    const region = REGIONS[Math.floor(Math.random() * REGIONS.length)];
    const date = new Date(
      today.getTime() - Math.random() * 2 * 365 * 24 * 60 * 60 * 1000
    );
    const quantitySold = Math.floor(Math.random() * 10) + 1;
    const salesAmount =
      (Math.floor(Math.random() * 200) + 20) * quantitySold;

    data.push({
      id: `sale_${i}`,
      productName: product,
      category,
      region,
      date: date.toISOString().split('T')[0],
      salesAmount,
      quantitySold,
    });
  }
  return data;
}

const salesData: Sale[] = generateSalesData(500);

export function getSalesData(): Sale[] {
  return salesData;
}

export function processDataForCharts(data: Sale[]): ProcessedChartData {
  const summary = {
    totalRevenue: 0,
    totalSales: data.length,
    totalQuantity: 0,
    revenueChange: '+20.1%', // mock
    salesChange: '+15.3%', // mock
    quantityChange: '+18.2%', // mock
  };

  const monthlySalesMap = new Map<string, number>();
  const categoryPerformanceMap = new Map<SaleCategory, number>();
  const regionRevenueMap = new Map<SaleRegion, number>();
  const productSales = new Map<string, { quantitySold: number; revenue: number }>();
  const years = new Set<string>();
  const categories = new Set<SaleCategory>();
  const regions = new Set<SaleRegion>();

  data.forEach((sale) => {
    summary.totalRevenue += sale.salesAmount;
    summary.totalQuantity += sale.quantitySold;

    const date = new Date(sale.date);
    const year = date.getFullYear().toString();
    const month = date.toLocaleString('default', { month: 'short' });
    const yearMonth = `${month} '${year.slice(2)}`;

    monthlySalesMap.set(
      yearMonth,
      (monthlySalesMap.get(yearMonth) || 0) + sale.salesAmount
    );
    categoryPerformanceMap.set(
      sale.category,
      (categoryPerformanceMap.get(sale.category) || 0) + sale.salesAmount
    );
    regionRevenueMap.set(
      sale.region,
      (regionRevenueMap.get(sale.region) || 0) + sale.salesAmount
    );
    
    const product = productSales.get(sale.productName) || { quantitySold: 0, revenue: 0 };
    product.quantitySold += sale.quantitySold;
    product.revenue += sale.salesAmount;
    productSales.set(sale.productName, product);

    years.add(year);
    categories.add(sale.category);
    regions.add(sale.region);
  });

  const allMonths = Array.from({ length: 24 }, (_, i) => {
    const d = new Date();
    d.setMonth(d.getMonth() - i);
    return `${d.toLocaleString('default', { month: 'short' })} '${d.getFullYear().toString().slice(2)}`;
  }).reverse();

  const monthlySales = allMonths.map(month => ({
    month,
    revenue: monthlySalesMap.get(month) || 0,
  }));

  const categoryPerformance = Array.from(categoryPerformanceMap.entries()).map(
    ([category, revenue]) => ({ category, revenue })
  );
  const regionRevenue = Array.from(regionRevenueMap.entries()).map(
    ([region, revenue]) => ({ region, revenue })
  );

  const bestSellingProducts = Array.from(productSales.entries())
    .map(([productName, data]) => ({
      productName,
      quantitySold: data.quantitySold,
      revenue: data.revenue,
    }))
    .sort((a, b) => b.quantitySold - a.quantitySold)
    .slice(0, 5);
  
  const filterOptions = {
    years: Array.from(years).sort().reverse(),
    categories: Array.from(categories).sort(),
    regions: Array.from(regions).sort(),
  };

  return {
    summary,
    monthlySales,
    categoryPerformance,
    regionRevenue,
    bestSellingProducts,
    filterOptions
  };
}


export function createDataSummary(data: Omit<ProcessedChartData, 'filterOptions'>): string {
    const summary = `
    - Total Revenue: ${formatCurrency(data.summary.totalRevenue)}
    - Total Sales Count: ${formatNumber(data.summary.totalSales)}
    - Total Quantity Sold: ${formatNumber(data.summary.totalQuantity)}
    `;

    const categorySummary = data.categoryPerformance
        .sort((a, b) => b.revenue - a.revenue)
        .map(c => `- ${c.category}: ${formatCurrency(c.revenue)}`)
        .join('\n');

    const regionSummary = data.regionRevenue
        .sort((a, b) => b.revenue - a.revenue)
        .map(r => `- ${r.region}: ${formatCurrency(r.revenue)}`)
        .join('\n');
    
    const bestSellersSummary = data.bestSellingProducts
        .map(p => `- ${p.productName}: ${formatNumber(p.quantitySold)} units, ${formatCurrency(p.revenue)}`)
        .join('\n');

    const monthlyTrend = data.monthlySales.slice(-6); // last 6 months
    const peakMonth = monthlyTrend.reduce((prev, current) => (prev.revenue > current.revenue) ? prev : current);
    
    return `
    Overall Performance:
    ${summary}

    Sales peaked in ${peakMonth.month} with revenue of ${formatCurrency(peakMonth.revenue)}.

    Category Performance:
    ${categorySummary}

    Region-wise Revenue:
    ${regionSummary}
    
    Top 5 Best-Selling Products:
    ${bestSellersSummary}
    `;
}
