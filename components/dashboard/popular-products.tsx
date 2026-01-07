import Image from "next/image";
import { TrendingUp, ChevronDown } from "lucide-react";
import { Product } from "@/lib/types/dashboard";

interface PopularProductsProps {
  products: Product[];
}

export function PopularProducts({ products }: PopularProductsProps) {
  return (
    <div className="flex flex-col gap-4.5 p-3.5 rounded-xl bg-bg-primary dark:bg-bg-primary">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold leading-6 tracking-[-0.36px] text-text-primary dark:text-white">
          Popular Product
        </h3>
        <button className="flex items-center gap-1 px-5 py-3.5 rounded-lg border border-brand-gray-200 dark:border-brand-gray-200 bg-bg-primary dark:bg-bg-primary hover:bg-gray-50 dark:hover:bg-[#2a2a2a] transition-colors">
          <span className="text-[13px] font-medium leading-4 tracking-[-0.13px] text-brand-gray-700 dark:text-gray-400">
            Weekly
          </span>
          <ChevronDown className="w-4 h-4 text-text-placeholder dark:text-gray-500" strokeWidth={1.5} />
        </button>
      </div>

      {/* Product List */}
      <div className="flex flex-col gap-3">
        {products.map((product) => (
          <div key={product.id} className="flex items-center gap-3">
            <div className="relative w-[52px] h-[52px] rounded-lg overflow-hidden flex-shrink-0">
              <Image
                src={product.image}
                alt={product.name}
                fill
                className="object-cover"
              />
            </div>
            <h4 className="flex-1 text-[13px] font-semibold leading-4 tracking-[-0.13px] text-text-primary dark:text-gray-200">
              {product.name}
            </h4>
            <div className="flex items-center gap-0.5 px-2.5 py-1 rounded-md bg-brand-orange-50">
              <span className="text-[13px] font-semibold leading-4 tracking-[-0.13px] text-brand-orange-400">
                {product.trendValue}
              </span>
              <TrendingUp className="w-4 h-4 text-brand-orange-400" strokeWidth={1.5} />
            </div>
          </div>
        ))}
      </div>

      {/* See More Button */}
      <button className="flex items-center justify-center gap-1 h-11 px-5 py-3.5 rounded-xl border border-brand-gray-200 dark:border-brand-gray-200 bg-bg-primary dark:bg-bg-primary w-full hover:bg-gray-50 dark:hover:bg-[#2a2a2a] transition-colors">
        <span className="text-[13px] font-medium leading-4 tracking-[-0.13px] text-brand-primary-400">
          See More
        </span>
      </button>
    </div>
  );
}
