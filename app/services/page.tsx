import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Truck Transport & Logistics Services | LOADZY",
  description:
    "LOADZY provides truck booking and logistics services across South India, including full load, part load, house shifting, packers & movers, industrial and commercial transport.",
  keywords: [
    "truck transport services",
    "truck booking",
    "logistics services",
    "transport services",
    "full load transport",
    "part load transport",
    "house shifting",
    "packers and movers",
    "industrial transport",
    "commercial transport",
  ],
  alternates: {
    canonical: "https://www.loadzyinfra.in/services",
  },
  openGraph: {
    title: "Truck Transport & Logistics Services | LOADZY",
    description:
      "Truck booking, logistics and transport services for full loads, part loads, house shifting, commercial and industrial goods across South India.",
    url: "https://www.loadzyinfra.in/services",
    siteName: "LOADZY",
    type: "website",
  },
};
const services = [
  {
    icon: "🚚",
    title: "Full Load Transport",
    description:
      "Dedicated truck transport for large commercial, industrial and household shipments.",
  },
  {
    icon: "📦",
    title: "Part Load Transport",
    description:
      "Move smaller shipments with suitable transport when part-load availability exists.",
  },
  {
    icon: "🏠",
    title: "Household Shifting",
    description:
      "Transport support for moving household goods between cities and locations.",
  },
  {
    icon: "📦",
    title: "Packers & Movers",
    description:
      "Truck transport support for residential and commercial shifting requirements.",
  },
  {
    icon: "🏭",
    title: "Industrial Transport",
    description:
      "Transport solutions for machinery, equipment, materials and industrial goods.",
  },
  {
    icon: "🥭",
    title: "Fruits & Vegetables",
    description:
      "Truck options for moving agricultural produce and other fresh goods.",
  },
  {
    icon: "🏢",
    title: "Commercial Goods",
    description:
      "Reliable transport options for business goods, cartons and regular shipments.",
  },
  {
    icon: "🌾",
    title: "Agricultural Goods Transport",
    description:
      "Transport for grains, seeds, fertilizers and agricultural products.",
  },
  {
    icon: "🏗️",
    title: "Construction Material Transport",
    description:
      "Transport cement, steel, tiles and other construction materials.",
  },
  {
    icon: "⚙️",
    title: "Machinery & Equipment Transport",
    description:
      "Heavy and commercial transport for machinery and equipment.",
  },
  {
    icon: "🏢",
    title: "Plant to Plant Transport",
    description:
      "Move goods and materials between manufacturing facilities.",
  },
  {
    icon: "🏬",
    title: "Warehouse Transport",
    description:
      "Warehouse-to-warehouse and warehouse distribution transport.",
  },
  {
    icon: "🏪",
    title: "Market & Wholesale Goods Transport",
    description:
      "Transport for wholesalers, markets, traders and distributors.",
  },
  {
    icon: "🛒",
    title: "FMCG & Consumer Goods Transport",
    description:
      "Reliable transportation for FMCG, retail and consumer products.",
  },
  {
    icon: "📦",
    title: "E-Commerce Goods Transport",
    description:
      "Transport for e-commerce orders, warehouses and distribution.",
  },
  {
    icon: "🔄",
    title: "Reverse Logistics",
    description:
      "Return goods, reverse movement and recovery logistics.",
  },
  {
    icon: "↩️",
    title: "Return Load Transport",
    description:
      "Find and manage return-load transportation opportunities.",
  },
  {
    icon: "🛣️",
    title: "Intercity Transport",
    description:
      "Goods transportation between cities across India.",
  },
  {
    icon: "🇮🇳",
    title: "Interstate Goods Transport",
    description:
      "Transport goods between states with pan-India coverage.",
  },
  {
    icon: "🌐",
    title: "Pan India Transport",
    description:
      "Truck and goods transportation services across India.",
  },
  {
    icon: "🚛",
    title: "Mini Truck & Tata Ace",
    description:
      "Small truck, Tata Ace and pickup transport for local loads.",
  },
  {
    icon: "🛺",
    title: "Ape Auto Transport",
    description:
      "Small goods vehicle transport for local deliveries.",
  },
  {
    icon: "🚲",
    title: "Bike & Small Parcel Delivery",
    description:
      "Local parcel and small goods delivery services.",
  },
  {
    icon: "🎪",
    title: "Exhibition Goods Transport",
    description:
      "Transport exhibition materials, displays and event goods.",
  },
  {
    icon: "🎪",
    title: "Event Logistics",
    description:
      "Transportation support for events, exhibitions and functions.",
  },
  {
    icon: "🏭",
    title: "Plant Relocation Transport",
    description:
      "Transport support for factory and plant relocation.",
  },
  {
    icon: "🚚",
    title: "Empty Return Load",
    description:
      "Transport solutions for empty-return and backhaul movements.",
  },
];

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-white text-slate-900">
      {/* Hero */}
      <section className="bg-gradient-to-br from-[#063B66] via-[#075985] to-[#021B36] px-6 py-20 text-white">
        <div className="mx-auto max-w-7xl text-center">
          <div className="font-bold tracking-widest text-[#12E6D3]">
            LOADZY TRANSPORT SERVICES
          </div>

          <h1 className="mt-4 text-4xl font-black leading-tight md:text-6xl">
  Truck Transport & Logistics Services
</h1>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-blue-100">
  Book trucks for full load, part load, house shifting, packers & movers,
  commercial goods and industrial transport across South India with LOADZY.
</p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href="/#book-form"
              className="rounded-xl bg-[#FFD21C] px-7 py-4 font-black text-blue-950 shadow-lg transition hover:bg-[#FFE66D]"
            >
              Get Your Transport Price →
            </Link>

            <Link
              href="/load-search"
              className="rounded-xl border border-blue-300 bg-blue-900 px-7 py-4 font-bold text-white transition hover:bg-blue-800"
            >
              Find Available Loads
            </Link>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <div className="font-bold text-[#08c9bd]">
              OUR SERVICES
            </div>

            <h2 className="mt-3 text-4xl font-black text-blue-950">
              Choose a transport service
            </h2>

            <p className="mx-auto mt-4 max-w-2xl leading-7 text-slate-600">
              LOADZY connects your transport requirement with suitable truck
              options across routes and load categories.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <div
                key={service.title}
                className="group rounded-3xl border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:border-[#08c9bd] hover:shadow-xl"
              >
                <div className="text-4xl">{service.icon}</div>

                <h3 className="mt-5 text-2xl font-black text-blue-950">
                  {service.title}
                </h3>

                <p className="mt-3 leading-7 text-slate-600">
                  {service.description}
                </p>
<Link
  href={
    {
      // KEEP THESE 8 EXACTLY AS THEY ARE
      "Full Truck Load (FTL)": "/full-load",
      "Part Load (LTL)": "/part-load",
      "Packers & Movers": "/packers-movers",
      "Household Shifting": "/house-shifting",
      "Commercial Transport": "/commercial-transport",
      "Industrial Transport": "/industrial-transport",
      "Fruits & Vegetables": "/fruits-vegetables",
      "Ape Auto": "/ape-auto",

      // NEW SERVICE CARDS → /services/...
      "Agricultural Goods Transport": "/services/agricultural-transport",
      "Construction Material Transport": "/services/construction-material-transport",
      "Machinery & Equipment Transport": "/services/machinery-transport",
      "Plant to Plant Transport": "/services/plant-to-plant-transport",
      "Warehouse Transport": "/services/warehouse-transport",
      "Market & Wholesale Goods Transport": "/services/market-goods-transport",
      "FMCG & Consumer Goods Transport": "/services/fmcg-transport",
      "E-Commerce Goods Transport": "/services/ecommerce-transport",
      "Reverse Logistics": "/services/reverse-logistics",
      "Return Load Transport": "/services/return-load-transport",
      "Intercity Transport": "/services/intercity-transport",
      "Interstate Goods Transport": "/services/interstate-transport",
      "Pan India Transport": "/services/pan-india-transport",
      "Mini Truck & Tata Ace": "/services/mini-truck-transport",
      "Ape Auto Transport": "/services/ape-auto",
      "Bike & Small Parcel Delivery": "/services/local-parcel-delivery",
      "Exhibition Goods Transport": "/services/exhibition-transport",
      "Event Logistics": "/services/event-logistics",
      "Plant Relocation Transport": "/services/plant-relocation-transport",
      "Empty Return Load": "/services/empty-return-load",
    }[service.title] ?? "/#book-form"
  }
  className="mt-6 inline-block font-black text-teal-600 transition group-hover:text-teal-700"
>
  View Service →
</Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="bg-slate-50 px-6 py-20">
        <div className="mx-auto max-w-6xl text-center">
          <div className="font-bold text-[#08c9bd]">
            HOW LOADZY WORKS
          </div>

          <h2 className="mt-3 text-4xl font-black text-blue-950">
            Simple steps. Faster transport.
          </h2>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl bg-white p-7 shadow-sm">
              <div className="text-4xl">1️⃣</div>
              <h3 className="mt-4 text-xl font-black text-blue-950">
                Tell us your requirement
              </h3>
              <p className="mt-3 leading-7 text-slate-600">
                Enter your pickup, delivery, load type, truck type and pickup
                date.
              </p>
            </div>

            <div className="rounded-2xl bg-white p-7 shadow-sm">
              <div className="text-4xl">2️⃣</div>
              <h3 className="mt-4 text-xl font-black text-blue-950">
                Find a suitable truck
              </h3>
              <p className="mt-3 leading-7 text-slate-600">
                LOADZY checks available transport and matching requirements.
              </p>
            </div>

            <div className="rounded-2xl bg-white p-7 shadow-sm">
              <div className="text-4xl">3️⃣</div>
              <h3 className="mt-4 text-xl font-black text-blue-950">
                Move your load
              </h3>
              <p className="mt-3 leading-7 text-slate-600">
                Confirm the transport and move your goods with LOADZY.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Lead CTA */}
      <section className="bg-blue-950 px-6 py-20 text-white">
        <div className="mx-auto max-w-4xl text-center">
          <div className="font-bold text-[#12E6D3]">
            NEED TRANSPORT?
          </div>

          <h2 className="mt-3 text-4xl font-black md:text-5xl">
            Tell LOADZY what you need to move
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-8 text-blue-100">
            Submit your transport requirement and our team will contact you
            about the available truck options.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href="/#book-form"
              className="rounded-xl bg-[#FFD21C] px-8 py-4 font-black text-blue-950 shadow-lg transition hover:bg-[#FFE66D]"
            >
              Get Your Transport Price →
            </Link>

            <a
              href="https://wa.me/919019499448"
              target="_blank"
              rel="noreferrer"
              className="rounded-xl bg-teal-500 px-8 py-4 font-black text-white shadow-lg transition hover:bg-teal-600"
            >
              WhatsApp LOADZY
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}