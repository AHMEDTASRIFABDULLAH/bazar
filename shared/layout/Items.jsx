export default function Items({ children }) {
  return (
    <div className="px-6 ">
      <h1 className="relative pb-1 font-medium  cursor-pointer group">
        {children}
        <span className="absolute left-0 bottom-0 w-0 h-[1px] bg-black transition-all duration-300 group-hover:w-full"></span>
      </h1>
    </div>
  );
}
