import buma2 from "@/assets/buma2.jpg";
import lia2 from "@/assets/lia2.jpg";
import loretta2 from "@/assets/loretta2.jpg";
import siena2 from "@/assets/siena2.jpg";
import pola2 from "@/assets/pola2.jpg";
import mila2 from "@/assets/mila2.jpg";
import legato2 from "@/assets/legato2.jpg";
import simba2 from "@/assets/simba2.png";

export interface Product {
  slug: string;
  cat: string;
  collection: string;
  name: string;
  desc: string;
  image: string;
  imageHover: string;
  heroImage: string;
}

export const products: Product[] = [
  {
    slug: "buma",
    cat: "sofa",
    collection: "Sofas",
    name: "Buma",
    desc: "A low-profile statement sofa with generous seat depth and cloud-soft cushioning. Available in 3 upholstery grades.",
    image: "https://res.cloudinary.com/dm9k1oaik/image/upload/f_auto,q_auto,w_1200/v1773662441/buma1_qocubx.jpg",
    imageHover: "https://res.cloudinary.com/dm9k1oaik/image/upload/f_auto,q_auto,w_1200/v1773662441/buma2_gm9xev.jpg",
    heroImage: buma2,
  },
  {
    slug: "franka",
    cat: "sofa",
    collection: "Modular Sofas",
    name: "Franka",
    desc: "An architectural modular system — configure it to your space, your way. Seamless joins, precise engineering.",
    image: "https://res.cloudinary.com/dm9k1oaik/image/upload/f_auto,q_auto,w_1200/v1773662439/franka_1_qx74mg.jpg",
    imageHover: "https://res.cloudinary.com/dm9k1oaik/image/upload/f_auto,q_auto,w_1200/v1773662444/franks2_zpoakp.jpg",
    heroImage: "https://res.cloudinary.com/dm9k1oaik/image/upload/f_auto,q_auto,w_1920/v1773662444/franks2_zpoakp.jpg",
  },
  {
    slug: "lia",
    cat: "sofa",
    collection: "Sofas",
    name: "Lia",
    desc: "Clean lines and a structured silhouette. The Lia brings restraint and warmth to any living space.",
    image: "https://res.cloudinary.com/dm9k1oaik/image/upload/f_auto,q_auto,w_1200/v1773662444/lia_sczkpv.jpg",
    imageHover: "https://res.cloudinary.com/dm9k1oaik/image/upload/f_auto,q_auto,w_1200/v1773662444/lia2_khlq9a.jpg",
    heroImage: lia2,
  },
  {
    slug: "loretta",
    cat: "sofa",
    collection: "Corner Sofas",
    name: "Loretta",
    desc: "A commanding corner configuration. The Loretta dominates a room with quiet authority. 2 sizes, 5 colours.",
    image: "https://res.cloudinary.com/dm9k1oaik/image/upload/f_auto,q_auto,w_1200/v1773662444/loretta_ytetdd.jpg",
    imageHover: "https://res.cloudinary.com/dm9k1oaik/image/upload/f_auto,q_auto,w_1200/v1773662443/loretta2_fnkoqk.jpg",
    heroImage: loretta2,
  },
  {
    slug: "pola",
    cat: "sofa",
    collection: "Sofas",
    name: "Pola",
    desc: "Compact in scale, generous in character. The Pola suits intimate rooms without compromising on presence.",
    image: "https://res.cloudinary.com/dm9k1oaik/image/upload/f_auto,q_auto,w_1200/v1773662443/pola_lizuor.jpg",
    imageHover: "https://res.cloudinary.com/dm9k1oaik/image/upload/f_auto,q_auto,w_1200/v1773662444/pola2_sjuf0c.jpg",
    heroImage: pola2,
  },
  {
    slug: "siena",
    cat: "sofa",
    collection: "Sofas",
    name: "Siena",
    desc: "Italian-inspired proportions with a deeply comfortable seat. Feels like luxury before you sit down.",
    image: "https://res.cloudinary.com/dm9k1oaik/image/upload/f_auto,q_auto,w_1200/v1773662442/siena_bxq24r.jpg",
    imageHover: "https://res.cloudinary.com/dm9k1oaik/image/upload/f_auto,q_auto,w_1200/v1773662443/siena2_rhxcpq.jpg",
    heroImage: siena2,
  },
  {
    slug: "simba",
    cat: "sofa",
    collection: "Sofas",
    name: "Simba",
    desc: "Effortlessly oversized. The Simba is built for living — deep, enveloping, and impossible to leave.",
    image: "https://res.cloudinary.com/dm9k1oaik/image/upload/f_auto,q_auto,w_1200/v1773662442/simba_zoyjzr.jpg",
    imageHover: "https://res.cloudinary.com/dm9k1oaik/image/upload/f_auto,q_auto,w_1200/v1773662444/simba_2_p5mxbs.png",
    heroImage: simba2,
  },
  {
    slug: "legato",
    cat: "sofa",
    collection: "Sofas",
    name: "Legato",
    desc: "Named for its seamless flow, the Legato brings musical harmony to the living room. Structured. Serene.",
    image: "https://res.cloudinary.com/dm9k1oaik/image/upload/f_auto,q_auto,w_1200/v1773662441/legato_zzcjgd.png",
    imageHover: "https://res.cloudinary.com/dm9k1oaik/image/upload/f_auto,q_auto,w_1200/v1773662441/legato_2_nntvqs.jpg",
    heroImage: legato2,
  },
  {
    slug: "mila",
    cat: "sofa",
    collection: "Sofas",
    name: "Mila",
    desc: "Soft curves meet contemporary form. The Mila invites relaxation with effortless sophistication.",
    image: "https://res.cloudinary.com/dm9k1oaik/image/upload/f_auto,q_auto,w_1200/v1773662440/mila2_kymxwx.jpg",
    imageHover: "https://res.cloudinary.com/dm9k1oaik/image/upload/f_auto,q_auto,w_1200/v1773662440/mila2_kymxwx.jpg",
    heroImage: mila2,
  },
];
