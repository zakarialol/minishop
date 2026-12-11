//jsx -------------------------------
import Service from "../ui/service";
//icons ----------------------
import FastDeliveryIcon from "../../svgs/fastDeliverySvg";
import QualityIcon from "../../svgs/quealitySvg";
import OfferIcon from "../../svgs/offerSvg";
import SecureIcon from "../../svgs/secureSvg";
const services = [
  {
    id: 1,
    title: "Free Delivery",
    description:
      "Enjoy free delivery on your orders with no extra shipping costs.",
    icon: FastDeliveryIcon,
  },
  {
    id: 2,
    title: "Quality Guarantee",
    description: "We ensure every product meets our quality standards.",
    icon: QualityIcon,
  },
  {
    id: 3,
    title: "Daily Offers",
    description: "Discover exclusive deals and exciting discounts every day.",
    icon: OfferIcon,
  },
  {
    id: 4,
    title: "100% Secure Payment",
    description: "Shop with confidence using safe and secure payment methods.",
    icon: SecureIcon,
  },
];
export default function ServiceWeOffer() {
  return (
    <div className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-4 px-2 lg:px-[15%] my-10">
      {services.map((service) => {
        return (
          <Service
            key={service.id}
            title={service.title}
            description={service.description}
            icon={service.icon}
          />
        );
      })}
    </div>
  );
}
