import { Routes, Route, Outlet } from 'react-router-dom';
import Home from './pages/Home';
import Learn from './pages/Learn';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/footer';
import Explore from "./pages/Explore";
import SignUp from "./pages/SignUp";
import SignIn from "./pages/SignIn";
import AssetDetail from "./pages/AssetDetail";



function NotFound() {
  return <h1>404 — Page not found</h1>;
}


function MainLayout() {
  return (
    <div>
      <Navbar />
      <Outlet />
      <Footer />
    </div>
  )
}

function App() {
  return (
    <Routes>
      {/* Routes WITH Navbar and Footer */}
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/learn" element={<Learn />} />
        <Route path="/explore" element={<Explore />} />
        <Route path="/asset/:id" element={<AssetDetail />} />
        <Route path="*" element={<NotFound />} />
      </Route>

      {/* Routes WITHOUT Navbar and Footer */}
      <Route path="/signUp" element={<SignUp />} />
      <Route path="/signIn" element={<SignIn />} />
    </Routes>
  );
}

export default App;