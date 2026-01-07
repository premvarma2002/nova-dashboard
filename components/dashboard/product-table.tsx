import Image from "next/image";
import { TrendingUp, TrendingDown, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface Product {
  id: string;
  name: string;
  image: string;
  category: string;
  price: number;
  stock: number;
  sales: number;
  trend: "up" | "down";
  trendValue: number;
}

interface ProductTableProps {
  products: Product[];
}

export function ProductTable({ products }: ProductTableProps) {
  return (
    <div className="bg-bg-primary dark:bg-bg-primary rounded-xl overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-brand-gray-200 dark:border-brand-gray-200 bg-bg-tertiary dark:bg-[#2a2a2a]">
              <th className="px-6 py-4 text-left text-[13px] font-semibold text-text-secondary dark:text-gray-400">
                Product Name
              </th>
              <th className="px-6 py-4 text-left text-[13px] font-semibold text-text-secondary">
                Category
              </th>
              <th className="px-6 py-4 text-left text-[13px] font-semibold text-text-secondary">
                Price
              </th>
              <th className="px-6 py-4 text-left text-[13px] font-semibold text-text-secondary">
                Stock
              </th>
              <th className="px-6 py-4 text-left text-[13px] font-semibold text-text-secondary">
                Sales
              </th>
              <th className="px-6 py-4 text-left text-[13px] font-semibold text-text-secondary">
                Trend
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-brand-gray-200">
            {products.map((product) => (
              <tr key={product.id} className="hover:bg-bg-tertiary dark:hover:bg-[#2a2a2a] transition-colors border-b border-brand-gray-200 dark:border-brand-gray-200">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="relative w-10 h-10 rounded-lg overflow-hidden flex-shrink-0">
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <p className="text-[13px] font-semibold text-text-primary dark:text-gray-200">
                        {product.name}
                      </p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className="text-[13px] text-text-secondary dark:text-gray-400">
                    {product.category}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span className="text-[13px] font-semibold text-text-primary dark:text-gray-200">
                    ${product.price.toLocaleString()}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span className={cn(
                    "text-[13px] font-semibold",
                    product.stock > 50 ? "text-green-600" : product.stock > 20 ? "text-yellow-600" : "text-red-600"
                  )}>
                    {product.stock} units
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span className="text-[13px] font-semibold text-text-primary dark:text-gray-200">
                    {product.sales.toLocaleString()}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className={cn(
                    "flex items-center gap-1 px-2.5 py-1 rounded-md w-fit",
                    product.trend === "up" ? "bg-brand-orange-50" : "bg-brand-red-50"
                  )}>
                    <span className={cn(
                      "text-[13px] font-semibold",
                      product.trend === "up" ? "text-brand-orange-400" : "text-brand-red-400"
                    )}>
                      {product.trendValue}%
                    </span>
                    {product.trend === "up" ? (
                      <TrendingUp className="w-3 h-3 text-brand-orange-400" strokeWidth={2} />
                    ) : (
                      <TrendingDown className="w-3 h-3 text-brand-red-400" strokeWidth={2} />
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
