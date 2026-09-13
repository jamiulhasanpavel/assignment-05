import type { Technology } from "../App";

type TechnologyListProps = {
  onAdd: (technology: Technology) => void;
};

function TechnologyList({ onAdd }: TechnologyListProps) {
  const technologies: Technology[] = [
    {
      name: "React",
      description: "A JavaScript library for building user interfaces.",
    },
    {
      name: "Vue.js",
      description: "A progressive JavaScript framework.",
    },
    {
      name: "Svelte",
      description: "A modern frontend framework.",
    },
    {
      name: "Angular",
      description: "A TypeScript-based framework for web applications.",
    },
    {
      name: "Next.js",
      description: "A React framework for building full-stack web applications.",
    },
    {
      name: "TypeScript",
      description: "A strongly typed programming language built on JavaScript.",
    },
    {
      name: "Node.js",
      description: "A JavaScript runtime for building backend applications.",
    },
    {
      name: "Express.js",
      description: "A minimal and flexible Node.js web application framework.",
    },
    {
      name: "Tailwind CSS",
      description: "A utility-first CSS framework for rapidly building interfaces.",
    },
    {
      name: "Bootstrap",
      description: "A popular CSS framework for responsive web design.",
    },
    {
      name: "MongoDB",
      description: "A NoSQL database for modern application development.",
    },
    {
      name: "Firebase",
      description: "A platform providing backend services for web and mobile apps.",
    },
  ];

  return (
    <section className="mx-auto max-w-6xl px-6 py-12">
      <div className="mb-8">
        <h2 className="text-2xl font-bold">
          Explore the{" "}
          <span className="text-pink-500">Technologies</span>
        </h2>

        <p className="mt-2 text-sm text-gray-500">
          Pick one technology per category to build your ideal stack.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {technologies.map((technology) => (
          <div
            key={technology.name}
            className="rounded-lg border p-5"
          >
            <h3 className="font-bold">
              {technology.name}
            </h3>

            <p className="mt-2 text-sm text-gray-500">
              {technology.description}
            </p>

            <button
              onClick={() => onAdd(technology)}
              className="mt-5 w-full rounded bg-gray-900 py-2 text-sm text-white"
            >
              Add to Stack
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default TechnologyList;