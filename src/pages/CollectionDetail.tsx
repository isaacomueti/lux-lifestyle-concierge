import { Link, useParams } from "react-router-dom";
import { products } from "@/data/products";
import { useFadeIn } from "@/hooks/use-fade-in";
import RevealImage from "@/components/RevealImage";
import PageHero from "@/components/PageHero";

const CollectionDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const product = products.find((p) => p.slug === slug);
  const ref = useFadeIn();

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-6">
        <h1 className="font-serif text-4xl text-foreground">Collection not found</h1>
        <Link to="/collections" className="btn-ghost">← Back to Collections</Link>
      </div>
    );
  }

  const related = products.filter((p) => p.slug !== product.slug).slice(0, 3);

  return (
    <div ref={ref}>
      <PageHero eyebrow={product.collection} title={product.name} />

      <div className="py-20 px-8 md:px-16 max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-start">
        <div className="fi-left">
          <RevealImage
            src={product.image}
            hoverSrc={product.imageHover}
            alt={product.name}
            className="h-[450px] md:h-[550px]"
          />
        </div>
        <div className="fi-right flex flex-col justify-center py-8">
          <p className="eyebrow">{product.collection}</p>
          <h2 className="text-[clamp(36px,4vw,60px)] text-foreground leading-[1.07] mb-6">{product.name}</h2>
          <div className="divider" />
          <p className="font-sans font-light text-sm leading-[1.95] text-stone tracking-[0.03em] mb-8 max-w-[420px]">
            {product.desc}
          </p>
          <p className="font-sans font-light text-sm leading-[1.95] text-stone tracking-[0.03em] mb-10 max-w-[420px]">
            Every piece is sourced from the finest European ateliers — selected for craftsmanship, materiality, and the life it makes more beautiful. Worldwide delivery with full white-glove installation included.
          </p>
          <Link to="/contact" className="btn-lux btn-lux-gold">Enquire about {product.name}</Link>
        </div>
      </div>

      {/* Second image full width */}
      <div className="fi px-8 md:px-16 max-w-[1400px] mx-auto pb-20">
        <div className="h-[400px] md:h-[500px] overflow-hidden">
          <img src={product.imageHover} alt={`${product.name} lifestyle`} className="w-full h-full object-cover" />
        </div>
      </div>

      {/* Related */}
      {related.length > 0 && (
        <section className="bg-page-alt border-t border-border py-20 px-8 md:px-16">
          <div className="max-w-[1400px] mx-auto">
            <div className="fi">
              <p className="eyebrow">More from our collections</p>
              <h2 className="text-[clamp(28px,3vw,42px)] text-foreground leading-[1.1] mb-10">You may also like</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-px">
              {related.map((p) => (
                <Link
                  key={p.slug}
                  to={`/collections/${p.slug}`}
                  className="fi no-underline bg-page overflow-hidden hover:bg-parchment transition-colors duration-400 group"
                >
                  <div className="h-[260px] overflow-hidden">
                    <img src={p.image} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  </div>
                  <div className="p-6 pb-8">
                    <p className="font-sans font-extralight text-[8.5px] tracking-[0.42em] uppercase text-gold mb-2">{p.collection}</p>
                    <p className="font-serif font-normal text-[20px] text-foreground">{p.name}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
};

export default CollectionDetail;
