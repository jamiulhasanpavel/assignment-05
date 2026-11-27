import type { Technology } from "../App";

type YourStackProps = {
  stack: Technology[];
  onRemove: (technologyName: string) => void;
  onRemoveAll: () => void;
};

function YourStack({ stack, onRemove, onRemoveAll }: YourStackProps) {
  return (
    <aside id="your-stack" className="sticky top-6 rounded-2xl border border-gray-200 p-5">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-lg font-bold">Your Stack</h2>
        <span className="rounded-full bg-pink-50 px-3 py-1 text-xs font-semibold text-pink-600">
          {stack.length} selected
        </span>
      </div>

      {stack.length === 0 ? (
        <div className="mt-5 rounded-xl border border-dashed border-gray-300 p-6 text-center text-sm text-gray-400">
          Your stack is empty
        </div>
      ) : (
        <>
          <div className="mt-5 space-y-3">
            {stack.map((technology) => (
              <div key={technology.id} className="flex items-center gap-3 rounded-xl border border-gray-100 p-3">
                <img src={technology.icon} alt="" className="h-9 w-9 object-contain" />
                <div className="min-w-0 flex-1 text-left">
                  <h3 className="truncate text-sm font-bold">{technology.name}</h3>
                  <p className="text-xs text-gray-500">{technology.category}</p>
                </div>
                <button
                  type="button"
                  aria-label={`Remove ${technology.name}`}
                  onClick={() => onRemove(technology.name)}
                  className="text-base"
                >
                  ❌
                </button>
              </div>
            ))}
          </div>
          <button
            type="button"
            onClick={onRemoveAll}
            className="mt-4 w-full rounded-lg border border-red-200 py-2 text-sm font-semibold text-red-600 hover:bg-red-50"
          >
            Remove All
          </button>
        </>
      )}
    </aside>
  );
}

export default YourStack;