// src/pages/ModaPraia.tsx

import { useProductsByCategory } from "../hooks/useProductByCategory";
import ProductGrid from "../components/ProductGrid";

export default function ModaPraia() {
  const { products, loading, totalCount } = useProductsByCategory({
    categoria: "moda-praia",
    apenasDisponiveis: true,
  });

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="bg-gradient-to-r from-blue-400 to-cyan-400 rounded-2xl p-8 mb-8 text-white">
        <h1 className="text-3xl font-bold">Moda Praia</h1>
        <p className="mt-2">Biquínis, sungas, saídas de praia e acessórios</p>
        <p className="text-sm mt-1 opacity-80">{totalCount} produtos disponíveis</p>
      </div>

      <ProductGrid products={products} loading={loading} columns={4} />
    </div>
  );
}