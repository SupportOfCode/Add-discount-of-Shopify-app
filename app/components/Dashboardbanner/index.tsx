import banner from "~/assets/bannerShiping.png"

export default function Dashboardcomponents() {
  return (
    <div className="banner">
      <img src={banner} alt="Banner" className="bannerImage" />
      <div className="content">
        <h1 className="title">Shipping Discounts</h1>
        <p className="subtitle">
            Increase your store functionality with discount for your shipping rate. 
        </p>
      </div>
    </div>
  );
}
