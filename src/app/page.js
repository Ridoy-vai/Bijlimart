import HeroBanner from "@/omponents/Herobaner";
import CategorySection from "@/omponents/CategorySection";
import FeaturedProducts from "@/omponents/FeaturedProducts";
import LatestProducts from "@/omponents/LatestProducts";

export default function Home() {
  return (
    <>
      <HeroBanner />
      <CategorySection />
      <FeaturedProducts />
      <LatestProducts />
    </>
  );
}
