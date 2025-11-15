"use client";
import { useAuth } from "@/shared/AuthContext";
import Image from "next/image";
import Link from "next/link";

export default function CategoryCart({ products }) {
  const { gridView, setAddCart, setIsShop } = useAuth();
  const handelAddCart = (product) => {
    setAddCart((prev) => [...prev, product]);
    setIsShop(true)
  };
  if (gridView) {
    return (
      <div className="grid grid-cols-2 gap-6">
        {products.map((product) => (
          <div
            key={product.slug}
            className="border border-gray-300 p-4 rounded-md"
          >
            <Link href={`/details/${product.slug}`}>
              <Image
                src={product.featured_image}
                alt={product.product_name || "Product Image"}
                width={300}
                height={400}
                className="w-full rounded-md"
              />
              <h1 className="text-center text-[16px] mt-2 font-medium">
                {product.product_name.length > 20
                  ? product.product_name.slice(0, 20) + "..."
                  : product.product_name}
              </h1>
              <p className="text-center my-2 text-gray-700">
                Tk {product.price || "N/A"}
                {product.previous_price && (
                  <span className="line-through ml-2 text-gray-400">
                    Tk {product.previous_price}
                  </span>
                )}
              </p>
            </Link>
            <button
              onClick={() => handelAddCart(product)}
              className="border-[#FC8934] border py-2 w-full mt-3 rounded-md text-black transform transition-transform duration-300 hover:scale-105"
            >
              Quick add
            </button>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      {products.map((product) => (
        <div
          key={product.slug}
          className="border border-gray-300 p-4 flex gap-6 items-center rounded-md"
        >
          <Link href={`/details/${product.slug}`}>
            <Image
              src={product.featured_image}
              alt={product.product_name || "Product Image"}
              width={300}
              height={400}
              className="w-[180px] rounded-md"
            />
          </Link>
          <div className="flex flex-col justify-center flex-1">
            <h1 className="text-[16px] font-medium">{product.product_name}</h1>
            <p className="my-2 text-gray-700">
              Tk {product.price || "N/A"}
              {product.previous_price && (
                <span className="line-through ml-2 text-gray-400">
                  Tk {product.previous_price}
                </span>
              )}
            </p>
            {product.short_description && (
              <p className="text-gray-500 text-sm">
                {product.short_description}
              </p>
            )}
            <button
              onClick={() => handelAddCart(product)}
              className="border-[#FC8934] border py-2 w-full sm:w-[150px] mt-3 rounded-md text-black transform transition-transform duration-300 hover:scale-105"
            >
              Quick add
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
