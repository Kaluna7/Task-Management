import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import Navigation from "./Components/Navigation/Navigation";
import Dashboard from "./Pages/Dashboard/Dashboard";
import Category from "./Pages/Category/Category";
import Task from "./Pages/Tasks/Task";

function App() {
  return (
    <BrowserRouter>
      <div className="flex min-h-screen bg-background text-text">
        <Navigation />
        <main className="h-screen flex-1 overflow-y-auto">
          <div className="mx-auto max-w-5xl px-5 py-6">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/categories" element={<Category />} />
              <Route path="/tasks" element={<Task />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </div>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
