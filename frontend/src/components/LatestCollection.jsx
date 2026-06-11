import React, { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import Title from "./Title";
import ProductItems from "./ProductItems";

function LatestCollection() {
	const { products } = useContext(ShopContext);
	const [latestProduct, setlatestProduct] = useState([]);
	useEffect(() => {
		setlatestProduct(products.slice(0, 10));
	}, [products]);
	return (
		<div className="my-10">
			<div className="text-center py-8 text-3xl">
				<Title text1="LATEST" text2={"COLLECTIONS"} />
				<p className="w-3/4 m-auto text-xs sm:text-sm md:text-base to-gray-600">
					Lorem ipsum dolor, sit amet consectetur adipisicing elit. Hic fugit
					maxime odio perspiciatis expedita est. At hic ut architecto, mollitia
					tempora, eaque amet illum eum repudiandae ipsum distinctio. Corporis,
					expedita.
				</p>
			</div>
			{/* Rendering products */}
			<div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 gap-y-6">
				{latestProduct?.map((item) => (
					<ProductItems
						key={item.id}
						id={item?.id}
						image={item.image}
						name={item.name}
						price={item.price}
					/>
				))}
			</div>
		</div>
	);
}

export default LatestCollection;
