import { useState } from "react";
import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home.jsx";
import Orders from "./pages/Orders.jsx";
import Collections from "./pages/Collections.jsx";
import About from "./pages/About.jsx";
import Contact from "./pages/Contact.jsx";
import Product from "./pages/Product.jsx";
import Cart from "./pages/Cart.jsx";
import Login from "./pages/Login.jsx";
import PlaceOrder from "./pages/PlaceOrder.jsx";
import Navlist from "./components/Navlist.jsx";

function App() {
	const [count, setCount] = useState(0);

	return (
		<div className="px-4 sm:px-[5vw] md:px-[7vw] lg:px-[9vw]">
			<Navlist />l
			<Routes>
				<Route path="/" element={<Home />} />
				<Route path="/collections" element={<Collections />} />
				<Route path="/about" element={<About />} />
				<Route path="/contact" element={<Contact />} />
				<Route path="/product/:productId" element={<Product />} />
				<Route path="/cart" element={<Cart />} />
				<Route path="/login" element={<Login />} />
				<Route path="/place-orders" element={<PlaceOrder />} />
				<Route path="/orders" element={<Orders />} />

				{/* <Route path="/product" element={<Product />} /> */}
			</Routes>
		</div>
	);
}

export default App;
