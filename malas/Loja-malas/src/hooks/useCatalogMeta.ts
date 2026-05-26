// src/hooks/useCatalogMeta.ts
import { useEffect, useState } from "react";

export function useCatalogMeta() {
  const [categorias, setCategorias] = useState<any[]>([]);
  const [subcategorias, setSubcategorias] = useState<any[]>([]);
  const [cores, setCores] = useState<any[]>([]);
  const [materiais, setMateriais] = useState<any[]>([]);

  useEffect(() => {
    async function load() {
      try {
        const base =
          import.meta.env.VITE_API_BASE_URL;

        const [cat, sub, cor, mat] = await Promise.all([
          fetch(`${base}/categorias`).then((r) => r.json()),
          fetch(`${base}/subcategorias`).then((r) => r.json()),
          fetch(`${base}/cores`).then((r) => r.json()),
          fetch(`${base}/materiais`).then((r) => r.json()),
        ]);

        setCategorias(cat);
        setSubcategorias(sub);
        setCores(cor);
        setMateriais(mat);
      } catch (err) {
        console.error("Erro ao carregar metadata", err);
      }
    }

    load();
  }, []);

  return { categorias, subcategorias, cores, materiais };
}