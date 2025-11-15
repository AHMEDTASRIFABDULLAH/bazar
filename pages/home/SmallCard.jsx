import Image from "next/image";

export default function SmallCard({ data }) {
  return (
    <>
      {data.map((product) => (
        <div
          key={product.id || product.slug}
          className="inline-block border border-gray-200 p-2 rounded-md"
        >
          <div className="overflow-hidden rounded-md">
            <Image
              src={product.featured_image || "/p1.webp"}
              alt={product.product_name || "Product Image"}
              width={200}
              height={100}
              className="transform transition-transform duration-300 hover:scale-95"
            />
          </div>
          <h1 className="text-center my-2 font-medium text-sm">
            {product.product_name.length > 15
              ? product.product_name.slice(0, 15) + "..."
              : product.product_name}
          </h1>
        </div>
      ))}
    </>
  );
}
