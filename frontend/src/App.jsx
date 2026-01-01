import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import ChatWidget from "./components/ChatWidget";
import Analytics from "./pages/Analytics";

export default function App() {
  return (
    <BrowserRouter>
      <div style={{ padding: 20 }}>
        <h1>Spotmies AI Support Chat</h1>

        <nav style={{ marginBottom: 20 }}>
          <Link to="/" style={{ marginRight: 10 }}>
            Chat
          </Link>
          <Link to="/analytics">Analytics</Link>
        </nav>

        <Routes>
          <Route path="/" element={<ChatWidget />} />
          <Route path="/analytics" element={<Analytics />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
