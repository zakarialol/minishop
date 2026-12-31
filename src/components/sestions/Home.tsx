//jsx
import FeaturesProduct from "./featuerProduct";
import ServiceWeOffer from "./serviceWeOffer";
import ProductCards from "./productscards";
export default function Home() {
  return (
    <>
      <div>
        <FeaturesProduct
          containerClassName="overflow-hidden relative bg-orange-50 relative"
          childClassName=" flex"
        />
      </div>
      {/* // services -------- */}
      <section>
        <ServiceWeOffer />
      </section>
      {/* // cared and categories  */}
      <section>
        <ProductCards />
      </section>
    </>
  );
}
