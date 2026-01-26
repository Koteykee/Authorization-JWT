import { BrowserRouter, Route, Routes } from "react-router-dom";

import { HomePage } from "./components/HomePage";
import { UserPage } from "./features/user/UserPage";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/user" element={<UserPage />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}

export default App;
