import { BsShop } from "react-icons/bs";
import Container from "../Container";

export default function Footer() {
  return (
    <>
      <div className="bg-[#E74913] ">
        <Container>
          <div className="mt-16 py-16 ">
            <div className="grid grid-cols-1  md:grid-cols-3  xl:grid-cols-5 gap-8  px-4 ">
              <div className="xl:col-span-2">
                <div className="flex items-center  gap-5">
                  <BsShop className="text-white cursor-pointer text-4xl " />
                  <h1 className="text-white text-3xl font-semibold">
                    Westferry
                  </h1>
                </div>
                <h1 className="font-semibold text-white my-6">
                  westferry: Your Trusted Source for Safe & Organic Food
                </h1>
                <p className="mb-4 text-white">
                  westferry is a leading e-commerce platform committed to
                  delivering safe, healthy, and organic food products across
                  Bangladesh. Renowned for its dedication to quality, westferry
                  offers a diverse range of health-focused items, including
                  premium mustard oil, pure ghee, organic honey, dates, chia
                  seeds, and an assortment of nuts. Each product is carefully
                  sourced and crafted to ensure maximum health benefits, meeting
                  the highest standards of purity and freshness.
                </p>
              
              </div>
              <div>
                <h1 className="font-semibold text-white">Company</h1>
                <h2 className="my-3 text-white">About Us</h2>
                <h1 className="text-white">Return Policy</h1>
              </div>
              <div>
                <h1 className="font-semibold text-white">Quick Help</h1>
                <h2 className="my-3 text-white">Customer Service</h2>
                <h1 className="text-white">Contact</h1>
              </div>
              <h1 className="font-semibold text-white">DBID ID : 437361334</h1>
            </div>
          </div>
        </Container>
        <div className=" text-center bg-[#FDB91A]  mt-6 p-6">
          <h1 className="text-sm text-black">
            © {new Date().getFullYear()} Westferry. All rights reserved.
          </h1>
        </div>
      </div>
    </>
  );
}
