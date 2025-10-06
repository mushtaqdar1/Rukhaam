import { HashRouter, Routes, Route, Outlet } from "react-router-dom";
import { Home } from "./pages/homePage.component";
import { Register } from "./pages/registerPage";
import { NotFound } from "./pages/notFoundPage.cmponent";
import { ScrollToTop } from "./animations/scrolltotop";
import { Navbar } from "./components/navbar.component";
import { Footer } from "./components/footer.component";
import { BranchSectionPage } from "../src/pages/depatement.page"; 
import { ThemeToggle } from "./components/toggleTheme.component";


const Layout = () => {
  return (
    <>
      <ScrollToTop></ScrollToTop>
      <ThemeToggle></ThemeToggle>
      <Navbar />{" "}
      <main className="pt-20 md:pt-24">
        <Outlet />{" "}
      </main>
      <Footer />{" "}
    </>
  );
};

function App() {
  return (
    <HashRouter>
      {" "}
      <Routes>
        {" "}
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="register" element={<Register />} />{" "}
          {/* NEW ROUTE ADDED HERE */}{" "}
          <Route path="department/:slug" element={<BranchSectionPage />} />
          <Route path="*" element={<NotFound />} />{" "}
        </Route>{" "}
      </Routes>{" "}
    </HashRouter>
  );
}

export default App;
