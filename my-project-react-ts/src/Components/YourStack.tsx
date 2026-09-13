function YourStack() {
  return (
    <aside className="mx-auto max-w-6xl px-6 py-12">
      <div className="rounded-lg border p-6">
        <h2 className="text-xl font-bold">
          Your Stack
        </h2>

        <p className="mt-2 text-sm text-gray-500">
          Your selected technologies will appear here.
        </p>

        <div className="mt-6 rounded border border-dashed p-8 text-center text-sm text-gray-400">
          Your stack is empty
        </div>
      </div>
    </aside>
  );
}

export default YourStack;