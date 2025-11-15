import CategoryCart from "./CategoryCart";
import FilterBtn from "./FilterBtn";
import Filters from "./Filters";
import GridviewOne from "./GridviewOne";
import GridViewtwo from "./GridViewtwo";

export default function Categorie({ products }) {
  return (
    <div>
      <h1 className="bg-[#FC8934] py-6 text-2xl text-white sm:text-3xl md:text-4xl md:py-8 text-center">
        Sarisha Oil
      </h1>
      <div className="flex">
        <Filters />
        <div className="w-full px-6">
          <div className="flex justify-between items-center">
            <div>
              <FilterBtn />
              <div className="my-6 hidden md:block ">
                <select className="w-full border-none rounded  py-2 focus:outline-none">
                  <option value="">Featured</option>
                  <option value="yes">Best Seller</option>
                  <option value="no">No</option>
                </select>
              </div>
            </div>
            <div className="flex items-center gap-6">
              <GridViewtwo />
              <GridviewOne />
            </div>
          </div>
          <CategoryCart products={products} />
        </div>
      </div>
    </div>
  );
}
