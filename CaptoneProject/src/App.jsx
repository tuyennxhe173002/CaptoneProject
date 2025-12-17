import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import PublicLayout from "./layouts/PublicLayout";
import HomePage from "./pages/Home/HomePage";
import { MusicProvider } from "./context/MusicContext";

export default function App() {
  return (
    <BrowserRouter>
      <MusicProvider>
        <Routes>
          <Route element={<PublicLayout />}>
            <Route path="/" element={<HomePage />} />
          </Route>
        </Routes>
      </MusicProvider>
    </BrowserRouter>
  );
}
