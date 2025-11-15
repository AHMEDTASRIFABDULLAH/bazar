import TopBar from "./TopBar";
import BottomBar from "./BottomBar";
import MiddleBar from "./MiddleBar";
import SearchModal from "./SearchModal";
import MobileSidebar from "./MobileSidebar";
import ShopingCart from "@/pages/home/ShopingCart";

export default function NavBar() {
  return (
    <div>
      <SearchModal />
      <ShopingCart />
      <MobileSidebar />
      <TopBar />
      <MiddleBar />
      <div className="hidden xl:block">
        <BottomBar />
      </div>
    </div>
  );
}
