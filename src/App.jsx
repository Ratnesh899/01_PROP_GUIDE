import "./App.css";
import BasicProps from "./components/BasicProps";
import ChildrenProps from "./components/ChildrenProps";
import ComplexProps from "./components/ComplexProps";
import RefProps from "./components/RefProps";
import ThemeToggler, {
  ThemeProvider,
} from "./components/ThemeToggler";

function Navigation() {
  const isDark = true;

  const sections = [
    {
      id: "basic",
      label: "Basic Props",
      icon: "📘",
    },
    {
      id: "ref",
      label: "Ref Props",
      icon: "🔗",
    },
    {
      id: "children",
      label: "Children Props",
      icon: "👶",
    },
    {
      id: "theme",
      label: "Theme Props",
      icon: "🎨",
    },
  ];

  return (
    <>
      <nav
        className={`sticky top-0 z-50 p-4 shadow-md ${
          isDark
            ? "bg-gray-900 text-white"
            : "bg-white text-gray-900"
        }`}
      >
        Navigation
      </nav>

      <div className="flex flex-wrap gap-4 p-4">
        {sections.map((section) => (
          <button
            key={section.id}
            className="cursor-pointer rounded-lg px-4 py-2 font-medium transition duration-300 hover:scale-105 hover:bg-blue-600 hover:text-white"
          >
            <span className="mr-2">{section.icon}</span>
            {section.label}
          </button>
        ))}
      </div>
    </>
  );
}

function AppContent() {
  return (
    <div className="min-h-screen bg-gray-800 text-white">
      <Navigation />

      <main className="mx-auto max-w-5xl space-y-8 p-8">
        <div className="mb-10">
          <h1 className="text-3xl font-bold">
            React Props Explained
          </h1>

          <p className="mt-2 text-gray-300">
            A comprehensive guide to understand props in React
          </p>
        </div>

        <BasicProps />
        <ChildrenProps/>
        <ComplexProps />
        <RefProps />
        <ThemeToggler />
      </main>
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}

export default App;