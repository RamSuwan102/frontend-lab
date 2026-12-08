
import { Link } from "react-router-dom";

export default function Home() {
  const features = [
    {
      title: "User Management",
      description: "View and manage all registered users easily.",
      icon: "👥",
    },
    {
      title: "Responsive Design",
      description: "Enjoy a smooth experience on mobile, tablet and desktop.",
      icon: "📱",
    },
    {
      title: "Dark Mode",
      description: "Switch between light and dark themes anytime.",
      icon: "🌙",
    },
  ];

  return (
    <div className="space-y-12">

      {/* Hero Section */}
      <section className="flex flex-col items-center justify-between gap-8 rounded-card bg-surface p-8 md:flex-row md:p-12">

        <div className="max-w-xl">
          <p className="mb-3 font-semibold text-primary">
            Welcome to frontend-lab
          </p>

          <h1 className="text-4xl font-bold text-fg md:text-5xl">
            Build Better Websites with Modern React
          </h1>

          <p className="mt-4 text-muted">
            Explore our modern frontend application with
            responsive layouts, reusable components and
            light and dark themes.
          </p>

          <Link
            to="/users"
            className="mt-6 inline-block rounded-card bg-primary px-6 py-3 font-medium text-primary-contrast hover:opacity-90"
          >
            Explore Users →
          </Link>
        </div>

        <div className="flex h-48 w-full max-w-xs items-center justify-center rounded-card bg-bg text-7xl md:h-64">
          💻
        </div>

      </section>

      {/* Feature Section */}
      <section>
        <h2 className="mb-6 text-2xl font-bold text-fg">
          Our Features
        </h2>

        <div className="grid grid-cols-1 gap-4 [grid-template-columns:repeat(auto-fit,minmax(16rem,1fr))]">

          {features.map((feature, index) => (
            <div
              key={index}
              className="rounded-card border border-line bg-surface p-6 shadow-sm"
            >
              <div className="mb-4 text-4xl">
                {feature.icon}
              </div>

              <h3 className="text-xl font-semibold text-fg">
                {feature.title}
              </h3>

              <p className="mt-2 text-muted">
                {feature.description}
              </p>
            </div>
          ))}

        </div>
      </section>

    </div>
  );
}