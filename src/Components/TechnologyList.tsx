import { useEffect, useState } from "react";
import type { Technology } from "../App";

type TechnologyListProps = {
  onAdd: (technology: Technology) => void;
  selectedIds: number[];
};

function TechnologyList({ onAdd, selectedIds }: TechnologyListProps) {
  const [technologies, setTechnologies] = useState<Technology[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadTechnologies = async () => {
      try {
        const response = await fetch("/technologies.json");
        if (!response.ok) throw new Error("Could not load technologies");
        const data: Technology[] = await response.json();
        setTechnologies(data);
      } catch (loadError) {
        setError(loadError instanceof Error ? loadError.message : "Could not load technologies");
      } finally {
        setLoading(false);
      }
    };

    loadTechnologies();
  }, []);

  return (
    <section id="technologies" className="min-w-0">
      <div className="mb-8">
        <h2 className="text-2xl font-bold">
          Explore the <span className="text-pink-500">Technologies</span>
        </h2>
        <p className="mt-2 text-sm text-gray-500">
          Pick the technologies you want to use in your next project.
        </p>
      </div>

      {loading && (
        <div className="flex min-h-64 items-center justify-center rounded-2xl border border-gray-200">
          <div className="flex items-center gap-3 text-gray-500">
            <span className="h-6 w-6 animate-spin rounded-full border-2 border-pink-500 border-t-transparent" />
            Loading technologies...
          </div>
        </div>
      )}

      {error && (
        <div role="alert" className="rounded-xl border border-red-200 bg-red-50 p-4 text-red-600">
          {error}
        </div>
      )}

      {!loading && !error && (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {technologies.map((technology) => {
            const selected = selectedIds.includes(technology.id);

            return (
              <article key={technology.id} className="rounded-2xl border border-gray-200 bg-white p-5 text-left shadow-sm">
                <div className="flex items-start justify-between">
                  <img
                    src={technology.icon}
                    alt={`${technology.name} icon`}
                    className="h-12 w-12 object-contain"
                  />
                  <span className="rounded-full border border-green-200 bg-green-50 px-3 py-1 text-xs text-green-600">
                    {technology.badge}
                  </span>
                </div>

                <h3 className="mt-5 text-xl font-semibold">{technology.name}</h3>
                <p className="mt-2 min-h-[84px] text-sm leading-6 text-gray-500">
                  {technology.description}
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-gray-100 pt-3 text-xs">
                  <span className="rounded-md bg-gray-100 px-2 py-1 text-gray-600">
                    {technology.category}
                  </span>
                  <span className="text-gray-600">{technology.difficulty}</span>
                  <span className="ml-auto">⭐ {technology.rating}</span>
                </div>

                <button
                  type="button"
                  disabled={selected}
                  onClick={() => onAdd(technology)}
                  className="mt-5 w-full rounded-xl bg-[#080d1d] py-3 text-sm font-semibold text-white hover:bg-pink-500 disabled:cursor-not-allowed disabled:bg-green-100 disabled:text-green-700"
                >
                  {selected ? "✅ Added to Stack" : "Add to Stack"}
                </button>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}

export default TechnologyList;