import { Route, Routes } from "react-router-dom";
import { Home } from "./pages/Home";
import { NotFound } from "./pages/NotFound";
import { Redirect } from "./pages/Redirect";

export function App() {
  return (
    <main className="h-dvh flex flex-col items-center justify-center mx-3">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/404" element={<NotFound />} />
        <Route path="/:shortCode" element={<Redirect />} />
      </Routes>
    </main>
  )
}