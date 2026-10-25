import { Navigate, Route, Routes } from "react-router-dom";
import DeliveryDashboard from "@/pages/Delivery/DeliveryDashboard";
import MainLayout from "./layouts/MainLayout";
import Home from "./pages/Home";
import About from "./pages/About";
import Assistant from "./pages/Assistant/Assistant";
import Stores from "./pages/Stores/Stores";
import StoreDetails from "./pages/StoreDetails/StoreDetails";
import Categories from "./pages/Categories";
import Products from "./pages/Products";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";
import Wishlist from "./pages/Wishlist";
import Checkout from "./pages/Checkout";
import OrderSuccess from "./pages/OrderSuccess";
import Orders from "./pages/Orders";
import OrderTracking from "./pages/OrderTracking";
import Profile from "./pages/Profile";
import Login from "./pages/Login/Login";
import Register from "./pages/Register/Register";
import ForgotPassword from "./pages/ForgotPassword/ForgotPassword";
import Contact from "./pages/Contact";
import FAQ from "./pages/FAQ";
import Privacy from "./pages/Privacy";
import Terms from "./pages/Terms";
import Careers from "./pages/Careers";
import BecomeSeller from "./pages/BecomeSeller";
import HelpCenter from "./pages/HelpCenter";
import Support from "./pages/Support";
import Blog from "./pages/Blog";
import NotFound from "./pages/NotFound";
import AdminDashboard from "./pages/AdminDashboard/AdminDashboard";
import SellerDashboard from "./pages/SellerDashboard/SellerDashboard";
import ProtectedRoute from "./components/common/ProtectedRoute";
import { useAuth } from "./hooks/useAuth";

const DashboardRedirect = () => {
  const { user, isInitializing } = useAuth();

  if (isInitializing) return null;
  if (user?.role === "admin") return <Navigate to="/admin" replace />;
  if (user?.role === "seller") return <Navigate to="/seller" replace />;
  if (user?.role === "delivery") return <Navigate to="/delivery/dashboard" replace />;
  return <Navigate to="/profile" replace />;
};

function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        {/* Home */}
        <Route path="/" element={<Home />} />

        {/* Company */}
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/careers" element={<Careers />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/help-center" element={<HelpCenter />} />
        <Route path="/support" element={<Support />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/terms" element={<Terms />} />
        <Route
          path="/delivery/dashboard"
          element={
            <ProtectedRoute roles={["delivery"]}>
              <DeliveryDashboard />
            </ProtectedRoute>
          }
        />


        {/* Stores */}
        <Route path="/stores" element={<Stores />} />
        <Route path="/store/:id" element={<StoreDetails />} />

        {/* Categories */}
        <Route path="/categories" element={<Categories />} />

        {/* Products */}
        <Route path="/products" element={<Products />} />
        <Route path="/products/:id" element={<ProductDetails />} />

        {/* AI Assistant — requires auth for real AI */}
        <Route path="/assistant" element={<Assistant />} />

        {/* Shopping — open */}
        <Route path="/cart" element={<Cart />} />
        <Route path="/wishlist" element={<Wishlist />} />

        {/* Shopping — protected */}
        <Route path="/checkout" element={<ProtectedRoute><Checkout /></ProtectedRoute>} />
        <Route path="/order-success" element={<ProtectedRoute><OrderSuccess /></ProtectedRoute>} />
        <Route path="/orders" element={<ProtectedRoute><Orders /></ProtectedRoute>} />
        <Route path="/orders/:id" element={<ProtectedRoute><OrderTracking /></ProtectedRoute>} />

        {/* Account */}
        <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/become-a-seller" element={<BecomeSeller />} />

        {/* ── Role-Protected Dashboards ───────────────────────────────── */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute roles={["admin"]}>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/seller"
          element={
            <ProtectedRoute roles={["seller", "admin"]}>
              <SellerDashboard />
            </ProtectedRoute>
          }
        />

        {/* Aliases */}
        <Route path="/contact-form" element={<Navigate to="/contact" replace />} />
        <Route path="/partner" element={<Navigate to="/become-a-seller" replace />} />
        <Route path="/shop" element={<Navigate to="/stores" replace />} />
        <Route path="/settings" element={<Navigate to="/profile" replace />} />
        <Route path="/dashboard" element={<ProtectedRoute><DashboardRedirect /></ProtectedRoute>} />

        {/* 404 */}
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

export default App;
