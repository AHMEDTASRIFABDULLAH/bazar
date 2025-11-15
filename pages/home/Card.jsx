import QuickAddBtn from "@/components/QuickAddBtn";
import Image from "next/image";
import Link from "next/link";

export default function Card({ products }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6">
      {products.map((product) => (
        <div
          key={product.id || product.slug}
          className="border border-gray-300 p-4 rounded-md"
        >
          <Link href={`/details/${product.slug}`}>
            <Image
              src={product.featured_image || "/placeholder.png"}
              alt={product.product_name || "Product Image"}
              width={300}
              height={400}
              className="w-full rounded-md"
            />
            <h1 className="text-center text-[16px] mt-2 font-medium">
              {product.product_name
                ? product.product_name.length > 20
                  ? product.product_name.slice(0, 20) + "..."
                  : product.product_name
                : "No Name"}
            </h1>
            <p className="text-center my-4 text-gray-700">
              Tk {product.price || "0.00"}
            </p>
          </Link>
          <QuickAddBtn product={product} />
        </div>
      ))}
    </div>
  );
}
