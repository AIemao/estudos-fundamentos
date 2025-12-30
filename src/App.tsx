import "./App.css";
import { topics } from "./data/topics";
import { useTheme } from "./hooks/useTheme";

function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="app">
      <header className="header">
        <div className="header-content">
          <h1>📚 Fundamentos de Engenharia de Software</h1>
          <button
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={`Mudar para tema ${
              theme === "light" ? "escuro" : "claro"
            }`}
          >
            {theme === "light" ? "🌙" : "☀️"}
          </button>
        </div>
      </header>

      <main className="main">
        <section className="topics-grid">
          {topics.map((topic) => (
            <div
              key={topic.id}
              className={`topic-card ${
                topic.concepts.length === 0 ? "disabled" : ""
              }`}
            >
              <span className="topic-icon">{topic.icon}</span>
              <h2>{topic.title}</h2>
              <p>{topic.description}</p>
              {topic.concepts.length > 0 ? (
                <span className="badge available">
                  {topic.concepts.length} conceitos • {topic.exercises.length}{" "}
                  exercícios
                </span>
              ) : (
                <span className="badge coming-soon">Em breve</span>
              )}
            </div>
          ))}
        </section>
      </main>
    </div>
  );
}

export default App;
