import { BrowserRouter, Route, Routes } from "react-router-dom";

import { HomePage } from "./components/HomePage";
import { UserPage } from "./features/user/UserPage";
import { AuthGuard } from "./components/AuthGuard/AuthGuard";
import { Toaster } from "react-hot-toast";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <main>
        <Toaster position="top-right" reverseOrder={false} />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route element={<AuthGuard />}>
            <Route path="/user" element={<UserPage />} />
          </Route>
        </Routes>
      </main>
    </BrowserRouter>
  );
}

export default App;
