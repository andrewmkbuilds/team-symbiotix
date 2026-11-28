import { useEffect, useState } from "react";
import { base44 } from "@/api/base44Client";

/**
 * Reads a page of records for one entity, with loading and error state.
 * Usage: const { items, loading, error } = useEntityList("Project", { status: "published" }, { sort: "order" });
 */
export function useEntityList(entityName, query = {}, options = {}) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const key = JSON.stringify({ query, options });

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);

    base44.entities[entityName]
      .filter(JSON.parse(key).query, JSON.parse(key).options)
      .then((res) => {
        if (!active) return;
        setItems(Array.isArray(res) ? res : res?.items ?? []);
      })
      .catch((err) => {
        if (!active) return;
        setItems([]);
        setError(err);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [entityName, key]);

  return { items, loading, error };
}