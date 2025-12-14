// src/components/CategoryList.tsx
import { useCategories } from "../hooks/useCategories";

export default function CategoryList() {
  const { categories, loading } = useCategories();

  if (loading)
    return <p className="text-center mt-10 text-lg">Cargando categorías...</p>;

  return (
    <div className="max-w-6xl mx-auto p-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {categories.map((cat) => (
        <div
          key={cat.id}
          className="bg-white rounded-xl shadow-lg overflow-hidden transform hover:scale-105 transition"
        >
          <img
            src={cat.image}
            alt={cat.name}
            className="w-full h-60 object-cover"
          />
          <h3 className="text-center font-bold text-lg py-2">{cat.name}</h3>
        </div>
      ))}
    </div>
  );
}
