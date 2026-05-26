// src/components/ProductGrid/ProductGrid.tsx

import ProductCard from "../ProductCard/ProductCard";

interface ProductGridProps {
  products: any[];
  loading?: boolean;
  columns?: 2 | 3 | 4 | 5;
  title?: string;
  emptyMessage?: string;
}

const gridCols = {
  2: "grid-cols-2 sm:grid-cols-2",
  3: "grid-cols-2 sm:grid-cols-2 lg:grid-cols-3",
  4: "grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4",
  5: "grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5",
};

function ProductGrid({ 
  products, 
  loading = false, 
  columns = 4, 
  title,
  emptyMessage = "Nenhum produto encontrado"
}: ProductGridProps) {
  
  if (loading) {
    return (
      <div>
        {title && <h2 className="text-2xl font-bold mb-6">{title}</h2>}
        <div className={`grid ${gridCols[columns]} gap-6`}>
          {[...Array(8)].map((_, i) => (
            <div key={`skeleton-${i}`} className="animate-pulse">
              <div className="bg-gray-200 aspect-square rounded-2xl mb-3" />
              <div className="h-4 bg-gray-200 rounded w-3/4 mb-2" />
              <div className="h-6 bg-gray-200 rounded w-1/2" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div>
      {title && <h2 className="text-2xl font-bold mb-6">{title}</h2>}
      <div className={`grid ${gridCols[columns]} gap-6`}>
        {products.map((product, index) => (
          <ProductCard 
            key={product.produto_id || product.id || index} 
            product={product} 
            index={index}
          />
        ))}
      </div>
    </div>
  );
}

export default ProductGrid;