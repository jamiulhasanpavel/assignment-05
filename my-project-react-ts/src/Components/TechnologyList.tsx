function TechnologyList() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-12">
      
      <div className="mb-8">
        <h2 className="text-2xl font-bold">
          Explore the{" "}
          <span className="text-pink-500">
            Technologies
          </span>
        </h2>

        <p className="mt-2 text-sm text-gray-500">
          Pick one technology per category to build your ideal stack.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        
        <div className="rounded-lg border p-5">
          <h3 className="font-bold">React</h3>
          <p className="mt-2 text-sm text-gray-500">
            A JavaScript library for building user interfaces.
          </p>

          <button className="mt-5 w-full rounded bg-gray-900 py-2 text-sm text-white">
            Add to Stack
          </button>
        </div>

        <div className="rounded-lg border p-5">
          <h3 className="font-bold">Vue.js</h3>
          <p className="mt-2 text-sm text-gray-500">
            A progressive JavaScript framework.
          </p>

          <button className="mt-5 w-full rounded bg-gray-900 py-2 text-sm text-white">
            Add to Stack
          </button>
        </div>

        <div className="rounded-lg border p-5">
          <h3 className="font-bold">Svelte</h3>
          <p className="mt-2 text-sm text-gray-500">
            A modern frontend framework.
          </p>

          <button className="mt-5 w-full rounded bg-gray-900 py-2 text-sm text-white">
            Add to Stack
          </button>
        </div>

      </div>
    </section>
  );
}

export default TechnologyList;