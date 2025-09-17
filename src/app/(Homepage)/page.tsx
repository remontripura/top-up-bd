import Banner from "@/components/homePageComponents/Banner/Banner";
import HomeProduct from "@/components/homePageComponents/homeProduct/HomeProduct";
import Notice from "@/components/homePageComponents/notice/Notice";


export default function Home() {
  return (
    <div className="w-full bg-white overflow-hidden">
      <Notice />
      <Banner  />
      <HomeProduct />
    </div>
  );
}