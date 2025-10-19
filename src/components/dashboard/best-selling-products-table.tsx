import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import type { BestSellingProduct } from '@/lib/types';
import { formatCurrency, formatNumber } from '@/lib/utils';

type BestSellingProductsTableProps = {
  data: BestSellingProduct[];
};

export default function BestSellingProductsTable({
  data,
}: BestSellingProductsTableProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Best-Selling Products</CardTitle>
        <CardDescription>
          Top 5 products by quantity sold.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Product</TableHead>
              <TableHead className="text-right">Quantity Sold</TableHead>
              <TableHead className="text-right">Total Revenue</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.map((product, index) => (
              <TableRow key={product.productName}>
                <TableCell>
                  <div className="flex items-center gap-2">
                    {index === 0 && <Badge>Top</Badge>}
                    <div className="font-medium">{product.productName}</div>
                  </div>
                </TableCell>
                <TableCell className="text-right">
                  {formatNumber(product.quantitySold)}
                </TableCell>
                <TableCell className="text-right">
                  {formatCurrency(product.revenue)}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
