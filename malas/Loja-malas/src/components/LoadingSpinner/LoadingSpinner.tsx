// src/components/LoadingSpinner/LoadingSpinner.tsx
export default function LoadingSpinner() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#FAF7F6]">
      <div className="text-center">
        <div className="w-16 h-16 border-4 border-[#C9948B] border-t-transparent rounded-full animate-spin mx-auto mb-4" />
        <p className="text-gray-500">Carregando...</p>
      </div>
    </div>
  );
}