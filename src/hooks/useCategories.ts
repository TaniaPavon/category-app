// src/hooks/useCategories.ts
import { useEffect, useState } from "react";
import axios from "axios";

export interface Category {
  id: number;
  name: string;
  image: string;
}

export function useCategories() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await axios.get<Category[]>(
          "https://api.escuelajs.co/api/v1/categories"
        );

        // Reemplazamos las imágenes de las categorías que sean camisas
        const updatedCategories = res.data.map((cat) => {
          if (cat.name.toLowerCase().includes("shirt") || cat.name.toLowerCase().includes("camisa")) {
            // Aquí pones tus imágenes personalizadas según la categoría
            return {
              ...cat,
              image: "https://i.etsystatic.com/39482654/r/il/363dab/4802909816/il_570xN.4802909816_1gis.jpg",
            };
          }
          return cat;
        });

        setCategories(updatedCategories);
        setLoading(false);
      } catch (error) {
        console.error("Error al cargar categorías", error);
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  return { categories, loading };
}
