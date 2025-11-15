import Image from "next/image";
import w1 from "@/public/p1.webp";
import w2 from "@/public/p2.webp";
import Container from "@/shared/Container";

export default function Featured() {
  return (
    <Container>
      <div className="flex flex-col md:flex-row gap-8 pt-8 md:pt-12">
        <div className="lg:w-1/2 flex flex-col justify-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Featured Collection
          </h2>
          <p className="text-gray-700 mb-6">
            Discover our exclusive featured collection of premium items curated
            to elevate your lifestyle. Each product is handpicked for quality
            and uniqueness.
          </p>
          <button className="bg-[#FC8934] cursor-pointer text-white px-6 py-3 rounded-md w-max hover:bg-orange-600 transition">
            Shop Now
          </button>
        </div>

        <div className="flex flex-col md:flex-row items-center gap-4">
          <Image
            className="w-full rounded-md"
            src={w2}
            width={300}
            height={300}
            alt="Featured Image"
          />
          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-4">
              <Image src={w1} width={300} height={300} alt="Featured Image" />
              <Image src={w1} width={300} height={300} alt="Featured Image" />
            </div>
            <div className="flex flex-col gap-4">
              <Image src={w1} width={300} height={300} alt="Featured Image" />
              <Image src={w1} width={300} height={300} alt="Featured Image" />
            </div>
          </div>
        </div>
      </div>
    </Container>
  );
}
