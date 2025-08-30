import { useImageLoader } from "app/hooks/useImageLoader";
import banner from "../../assets/bannerShiping.png";
import Skeleton from "./skeleton";

export default function Dashboardcomponents() {
  const { loader: bannerLoader } = useImageLoader({ source: banner });

  if (bannerLoader) return <Skeleton />;

  return (
    <div className="banner">
      <img src={banner} alt="Banner" className="bannerImage" />
      <div className="content">
        <h1 className="title">Shipping Discounts</h1>
        <p className="subtitle">
          Increase your store functionality with discount for your shipping
          rate.
        </p>
      </div>
    </div>
  );
}
