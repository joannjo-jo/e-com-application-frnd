import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./components/Login";
import Home from "./components/Homepage";
import AddProduct from "./components/AddProduct";
import Dashboard from "./components/AdminDashboard";
import AdminSidebar from "./components/AdminSidebar";
import ReadProduct from "./components/ReadProduct";
import ProductDisplay from "./components/Product";
import Profile from "./components/Profile";
import SignUp from "./components/Signin";
import AdminCartView from "./components/AdminCartView";
import CartPage from "./components/Cart";
import WishlistPage from "./components/wishlist";
import OrderPage from "./components/OrderPage";
import CartOrderPage from "./components/cartOrder";
import EditProductPage from "./components/EditProduct";
import AdminOrderView from "./components/AdminOrderView";
import OrderData from "./components/OrderData";
import LandingPage from "./components/Landingpage";
import LandingNavbar from "./components/LandingNavbar";
import AdminUserList from "./components/AdminUserList";
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/home" element={<Home />} />
        <Route path="/adminUserList" element={<AdminUserList />} />
        <Route path="/landingNavbar" element={<LandingNavbar />} />
        <Route path="/cartOrder" element={<CartOrderPage/>} />
        <Route path="/order/:productId" element={<OrderPage />} />
        <Route path="/wishlist" element={<WishlistPage/>} />
        <Route path="/login" element={<Login />} />
        <Route path="/add" element={<AddProduct />} />
        <Route path="/read/:id" element={<ReadProduct />} />
        <Route path="/dash" element={<Dashboard />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/sidebar" element={<AdminSidebar />} />
        <Route path="/productDisplay/:id" element={<ProductDisplay/>}/>
        <Route path="/profile" element={<Profile/>} />
        <Route path="/AdminCartView" element={<AdminCartView/>} />
        <Route path="/AdminOrderView" element={<AdminOrderView/>} />
        <Route path="/editproduct/:pdtId" element={<EditProductPage />} />
        <Route path="/orderdata" element={<OrderData/>} />
        <Route path="/read/:id" element={<ReadProduct/>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
