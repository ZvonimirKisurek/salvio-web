import { Navigate, Route, Routes } from "react-router-dom";
import { AppLayout } from "./components/AppLayout";
import { MarketingLayout } from "./components/MarketingLayout";
import { Contact } from "./pages/Contact";
import { Home } from "./pages/Home";
import { Onboarding } from "./pages/Onboarding";
import { Pricing } from "./pages/Pricing";
import { Product } from "./pages/Product";
import { Companies } from "./pages/app/Companies";
import { Search } from "./pages/app/Search";
import { Settings } from "./pages/app/Settings";
import { Sources } from "./pages/app/Sources";
import { Upload } from "./pages/app/Upload";

export function App() {
  return (
    <Routes>
      <Route element={<MarketingLayout />}>
        <Route index element={<Home />} />
        <Route path="product" element={<Product />} />
        <Route path="pricing" element={<Pricing />} />
        <Route path="contact" element={<Contact />} />
        <Route path="onboarding" element={<Onboarding />} />
      </Route>
      <Route path="app" element={<AppLayout />}>
        <Route index element={<Navigate to="search" replace />} />
        <Route path="search" element={<Search />} />
        <Route path="companies" element={<Companies />} />
        <Route path="upload" element={<Upload />} />
        <Route path="sources" element={<Sources />} />
        <Route path="settings" element={<Settings />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
