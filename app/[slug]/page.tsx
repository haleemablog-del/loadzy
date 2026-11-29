import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import fs from "node:fs/promises";
import path from "node:path";

import TransportEnquiryForm from "./TransportEnquiryForm";

const SITE_URL = "https://www.loadzyinfra.in";

type Location = {
  name: string;
  slug: string;
  state?: string;
  district?: string;
  routes?: string[];
  returnRoutes?: string[];
  nearbyAreas?: string[];
  famousFor?: string[];
  goods?: string[];
};

let locationsPromise: Promise<Location[]> | null = null;

async function getLocations(): Promise<Location[]> {
  if (!locationsPromise) {
    const filePath = path.join(
      process.cwd(),
      "data",
      "locations.json"
    );

    locationsPromise = fs
      .readFile(filePath, "utf8")
      .then((file) => JSON.parse(file) as Location[]);
  }

  return locationsPromise;
}

async function getLocation(
  slug: string
): Promise<Location | undefined> {
  const locations = await getLocations();

  return locations.find(
    (location) => location.slug === slug
  );
}

function getLocationUrl(route: string): string {
  const slug = route
    .toLowerCase()
    .trim()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

  return `/${slug}-transport`;
}

type PageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const location = await getLocation(slug);

  if (!location) {
    return {
      title: "Transport Services | LOADZY",
      description:
        "Find reliable truck transport, goods transport, full load, part load and household shifting services with LOADZY.",
    };
  }

  const locationName = location.name;

  const locationArea = [
    location.district,
    location.state,
  ]
    .filter(Boolean)
    .join(", ");

  const title =
    `${locationName} Transport Service | Truck Booking | LOADZY`;

  const description =
    `Find goods transport and truck booking options in ${locationName}` +
    `${locationArea ? `, ${locationArea}` : ""}. ` +
    `Explore full load, part load, commercial transport and household ` +
    `shifting with LOADZY.`;

  const canonicalUrl =
    `${SITE_URL}/${location.slug}`;

  const keywords = [
    `${locationName} transport service`,
    `${locationName} truck booking`,
    `${locationName} goods transport`,
    `${locationName} lorry booking`,
    `${locationName} full load transport`,
    `${locationName} part load transport`,
    `${locationName} house shifting`,
    `${locationName} packers and movers`,
    `${locationName} commercial transport`,
    `${locationName} industrial transport`,
    `${locationName} to Chennai transport`,
    `${locationName} to Bangalore transport`,
    `LOADZY transport`,
  ];

  return {
    title,
    description,
    keywords,

    alternates: {
      canonical: canonicalUrl,
    },

    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: "LOADZY",
      locale: "en_IN",
      type: "website",
    },

    robots: {
      index: true,
      follow: true,
    },
  };
}

export default async function LocationTransportPage({
  params,
}: PageProps) {
  const { slug } = await params;

  const location = await getLocation(slug);

  if (!location) {
    notFound();
  }

  const locationName = location.name;

  const locationArea = [
    location.district,
    location.state,
  ]
    .filter(Boolean)
    .join(", ");

  const routes =
    location.routes && location.routes.length > 0
      ? location.routes
      : [
          "Bengaluru",
          "Chennai",
          "Mysuru",
          "Hosur",
          "Coimbatore",
          "Salem",
          "Hyderabad",
          "Madurai",
        ];

  const returnRoutes =
    location.returnRoutes &&
    location.returnRoutes.length > 0
      ? location.returnRoutes
      : routes;

  const nearbyAreas =
    location.nearbyAreas &&
    location.nearbyAreas.length > 0
      ? location.nearbyAreas
      : [];

  const famousFor =
    location.famousFor &&
    location.famousFor.length > 0
      ? location.famousFor
      : [];

  const goods =
    location.goods &&
    location.goods.length > 0
      ? location.goods
      : [];

  const services = [
    {
      icon: "🚛",
      title: "Full Load Transport",
      description:
        "Explore dedicated truck options for larger consignments and goods requiring a full vehicle.",
      href: "/full-load",
    },
    {
      icon: "📦",
      title: "Part Load Transport",
      description:
        "Enquire about transport options for smaller consignments that may not require a full truck.",
      href: "/part-load",
    },
    {
      icon: "🏠",
      title: "House Shifting",
      description:
        "Plan the transportation of furniture, appliances, cartons and household belongings.",
      href: "/house-shifting",
    },
    {
      icon: "🧰",
      title: "Packers and Movers",
      description:
        "Explore vehicle arrangements for household and office relocation requirements.",
      href: "/packers-movers",
    },
    {
      icon: "🛒",
      title: "Commercial Transport",
      description:
        "Enquire about moving shop stock, business goods and commercial consignments.",
      href: "/commercial-transport",
    },
    {
      icon: "🏭",
      title: "Industrial Transport",
      description:
        "Share your shipment details to enquire about suitable transport for materials and equipment.",
      href: "/industrial-transport",
    },
  ];

  const faqs = [
    {
      question: `How can I book a truck in ${locationName}?`,
      answer:
        `Fill in the transport enquiry form with your name, phone number, ` +
        `pickup and delivery locations, service, truck type and pickup date. ` +
        `Submit the request and confirm availability and freight charges ` +
        `before finalising your booking.`,
    },
    {
      question: `Can I enquire about full load transport from ${locationName}?`,
      answer:
        `You can submit an enquiry for full load transport from ${locationName}. ` +
        `Vehicle suitability, availability and freight charges depend on your ` +
        `goods, route and pickup date.`,
    },
    {
      question: `Does LOADZY support part load transport from ${locationName}?`,
      answer:
        `You can enquire about part load transport for smaller consignments. ` +
        `Availability depends on the route, load size, timing and suitable ` +
        `transport options.`,
    },
    {
      question: `Can I arrange house shifting from ${locationName}?`,
      answer:
        `You can submit a household shifting enquiry from ${locationName}. ` +
        `Provide your pickup and delivery addresses, preferred moving date ` +
        `and details about your belongings.`,
    },
    {
      question: `Can I request transport from ${locationName} to Bangalore?`,
      answer:
        `You can submit a transport enquiry for ${locationName} to Bangalore. ` +
        `The vehicle, price and pickup schedule must be confirmed for your ` +
        `specific shipment.`,
    },
    {
      question: "How are freight charges calculated?",
      answer:
        "Freight charges may depend on distance, vehicle type, load weight " +
        "and dimensions, loading requirements, pickup date and availability. " +
        "Confirm the final quotation before booking.",
    },
    {
      question: `Can I request a return load from ${locationName}?`,
      answer:
        `You can enquire about return-load options for your route. Availability ` +
        `is not guaranteed and depends on matching loads and trucks.`,
    },
    {
      question: "Does submitting the enquiry guarantee a truck?",
      answer:
        "Submitting an enquiry does not automatically confirm a vehicle or " +
        "price. Wait for confirmation of truck availability, freight charges " +
        "and pickup arrangements.",
    },
  ];

  const pageUrl =
    `${SITE_URL}/${location.slug}`;

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name:
      `${locationName} Goods Transport and Truck Booking`,
    description:
      `Transport enquiries for full load, part load, commercial goods ` +
      `and household shifting from ${locationName}` +
      `${locationArea ? `, ${locationArea}` : ""}.`,
    serviceType: [
      "Full load transport",
      "Part load transport",
      "Commercial goods transport",
      "Household shifting transport",
      "Truck booking",
    ],
    url: pageUrl,
    provider: {
      "@type": "Organization",
      name: "LOADZY",
      url: SITE_URL,
    },
    areaServed: {
      "@type": "Place",
      name:
        `${locationName}` +
        `${locationArea ? `, ${locationArea}` : ""}, India`,
    },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: SITE_URL,
      },
      {
        "@type": "ListItem",
        position: 2,
        name:
          `${locationName} Transport`,
        item: pageUrl,
      },
    ],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <main className="min-h-screen bg-white text-slate-800">

      {/* SERVICE SCHEMA */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(serviceSchema).replace(
            /</g,
            "\\u003c"
          ),
        }}
      />

      {/* BREADCRUMB SCHEMA */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbSchema
          ).replace(/</g, "\\u003c"),
        }}
      />

      {/* FAQ SCHEMA */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            faqSchema
          ).replace(/</g, "\\u003c"),
        }}
      />

      {/* HERO */}
      <section className="relative overflow-hidden bg-[#10182D] text-white">

        <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#08A99F]/20 blur-3xl" />

        <div className="absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-yellow-400/10 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-2 md:items-center md:px-8 md:py-20">

          <div>

            {/* BREADCRUMB */}
            <nav
              aria-label="Breadcrumb"
              className="mb-7 text-sm text-slate-300"
            >
              <Link
                href="/"
                className="hover:text-teal-300"
              >
                Home
              </Link>

              <span className="mx-2">
                /
              </span>

              <span>
                {locationName} Transport
              </span>
            </nav>

            {/* BADGE */}
            <p className="inline-flex rounded-full border border-[#08A99F]/40 bg-[#08A99F]/10 px-4 py-2 text-sm font-bold tracking-wider text-teal-300">
              MOVE. CONNECT. DELIVER.
            </p>

            {/* H1 */}
            <h1 className="mt-5 text-4xl font-extrabold leading-tight tracking-tight md:text-6xl">

              {locationName} Transport Service

              <span className="mt-3 block text-[#08A99F]">
                Truck Booking Made Easier
              </span>

            </h1>

            {/* DESCRIPTION */}
            <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300">
              Find reliable goods transport and truck booking
              options from {locationName}
              {locationArea
                ? `, ${locationArea}`
                : ""}.
              Enquire for full load, part load,
              commercial transport, household shifting
              and more with LOADZY.
            </p>

            {/* LOCATION DETAILS */}
            {locationArea && (
              <div className="mt-6 flex flex-wrap gap-3">

                <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-300">
                  📍 {locationArea}
                </span>

                <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-300">
                  🚛 Truck Transport
                </span>

                <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-300">
                  📦 Full & Part Load
                </span>

              </div>
            )}

          </div>

          {/* EXISTING LOADZY ENQUIRY FORM */}
          <div>
            <TransportEnquiryForm
              locationName={locationName}
              locationSlug={location.slug}
              defaultPickup={locationName}
            />
          </div>

        </div>
      </section>

      {/* SERVICES */}
      <section className="bg-white py-16">

        <div className="mx-auto max-w-7xl px-5 md:px-8">

          <div className="max-w-3xl">

            <p className="text-sm font-bold uppercase tracking-wider text-[#08A99F]">
              LOADZY SERVICES
            </p>

            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#10182D] md:text-4xl">
              Transport Services in {locationName}
            </h2>

            <p className="mt-4 text-lg leading-8 text-slate-600">
              Explore transport solutions for household,
              commercial, industrial and general goods
              movement from {locationName}.
            </p>

          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

            {services.map((service) => (
              <Link
                key={service.title}
                href={service.href}
                className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >

                <div className="text-4xl">
                  {service.icon}
                </div>

                <h3 className="mt-4 text-xl font-bold text-[#10182D] group-hover:text-[#08A99F]">
                  {service.title}
                </h3>

                <p className="mt-3 leading-7 text-slate-600">
                  {service.description}
                </p>

              </Link>
            ))}

          </div>

        </div>
      </section>

      {/* POPULAR DESTINATIONS */}
      <section className="bg-slate-50 py-16">

        <div className="mx-auto max-w-7xl px-5 md:px-8">

          <p className="text-sm font-bold uppercase tracking-wider text-[#08A99F]">
            TRANSPORT ROUTES
          </p>

          <h2 className="mt-3 text-3xl font-extrabold text-[#10182D] md:text-4xl">
            Popular Transport Routes from {locationName}
          </h2>

          <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-600">
            Enquire about truck transport from {locationName}
            to popular cities and commercial destinations.
          </p>

          <div className="mt-8 grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">

            {routes.map((route) => (
              <Link
                key={route}
                href={getLocationUrl(route)}
                className="rounded-xl border border-slate-200 bg-white px-4 py-4 text-sm font-semibold text-slate-700 transition hover:border-[#08A99F] hover:text-[#08A99F]"
              >
                {locationName} → {route}
              </Link>
            ))}

          </div>

        </div>
      </section>

      {/* RETURN ROUTES */}
      {returnRoutes.length > 0 && (
        <section className="bg-white py-16">

          <div className="mx-auto max-w-7xl px-5 md:px-8">

            <p className="text-sm font-bold uppercase tracking-wider text-[#08A99F]">
              RETURN LOAD ROUTES
            </p>

            <h2 className="mt-3 text-3xl font-extrabold text-[#10182D] md:text-4xl">
              Return Transport Routes to {locationName}
            </h2>

            <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-600">
              You can also enquire about return-load
              transport options involving {locationName}.
              Availability depends on matching trucks,
              loads and schedules.
            </p>

            <div className="mt-8 grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">

              {returnRoutes.map((route) => (
                <Link
                  key={route}
                  href={getLocationUrl(route)}
                  className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-4 text-sm font-semibold text-slate-700 transition hover:border-[#08A99F] hover:text-[#08A99F]"
                >
                  {route} → {locationName}
                </Link>
              ))}

            </div>

          </div>
        </section>
      )}

      {/* NEARBY AREAS */}
      {nearbyAreas.length > 0 && (
        <section className="bg-[#10182D] py-16 text-white">

          <div className="mx-auto max-w-7xl px-5 md:px-8">

            <p className="text-sm font-bold uppercase tracking-wider text-teal-400">
              NEARBY AREAS
            </p>

            <h2 className="mt-3 text-3xl font-extrabold md:text-4xl">
              Transport Services Near {locationName}
            </h2>

            <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-300">
              LOADZY transport enquiries can also cover
              nearby areas around {locationName}.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">

              {nearbyAreas.map((area) => (
                <span
                  key={area}
                  className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-300"
                >
                  {area}
                </span>
              ))}

            </div>

          </div>
        </section>
      )}

      {/* FAMOUS FOR */}
      <section className="bg-white py-16">

        <div className="mx-auto max-w-7xl px-5 md:px-8">

          <p className="text-sm font-bold uppercase tracking-wider text-[#08A99F]">
            ABOUT THE LOCATION
          </p>

          <h2 className="mt-3 text-3xl font-extrabold text-[#10182D] md:text-4xl">
            About {locationName}
          </h2>

          <div className="mt-6 max-w-4xl text-lg leading-8 text-slate-600">

            <p>
              {locationName} is located in{" "}
              {location.district || "the local area"}
              {location.state ? `, ${location.state}` : ""}.
              Loadzy provides truck transport and goods movement services
              for customers, businesses, traders, manufacturers, retailers
              and households in and around {locationName}.
            </p>

            <p className="mt-5">
              Transport requirements from {locationName} can include household
              shifting, furniture and appliance movement, commercial goods,
              retail supplies and other cargo. Customers can enquire for
              full-load and part-load transport depending on their requirement.
            </p>

          </div>

          {famousFor.length > 0 && (
            <div className="mt-10">

              <h3 className="text-2xl font-extrabold text-[#10182D]">
                What {locationName} Is Known For
              </h3>

              <div className="mt-6 grid gap-5 md:grid-cols-2">

                {famousFor.map((item) => (
                  <div
                    key={item}
                    className="rounded-2xl border border-slate-200 bg-slate-50 p-6"
                  >

                    <div className="flex items-start gap-4">

                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#08A99F]/10 text-[#08A99F]">
                        ✓
                      </div>

                      <div>

                        <p className="font-bold text-[#10182D]">
                          {item}
                        </p>

                        <p className="mt-2 leading-7 text-slate-600">
                          These local activities contribute to regular
                          transportation requirements, including movement
                          of goods, supplies, household items and commercial
                          cargo.
                        </p>

                      </div>

                    </div>

                  </div>
                ))}

              </div>

            </div>
          )}

          {nearbyAreas.length > 0 && (
            <div className="mt-12">

              <h3 className="text-2xl font-extrabold text-[#10182D]">
                Areas Around {locationName}
              </h3>

              <p className="mt-3 max-w-3xl text-slate-600">
                Loadzy transport enquiries can also cover nearby areas
                around {locationName}.
              </p>

              <div className="mt-5 flex flex-wrap gap-3">

                {nearbyAreas.map((area) => (
                  <span
                    key={area}
                    className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-medium text-slate-700"
                  >
                    {area}
                  </span>
                ))}

              </div>

            </div>
          )}

        </div>

      </section>

      {/* GOODS */}
      {goods.length > 0 && (
        <section className="bg-slate-50 py-16">

          <div className="mx-auto max-w-7xl px-5 md:px-8">

            <p className="text-sm font-bold uppercase tracking-wider text-[#08A99F]">
              GOODS TRANSPORT
            </p>

            <h2 className="mt-3 text-3xl font-extrabold text-[#10182D] md:text-4xl">
              Goods Commonly Transported from {locationName}
            </h2>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">

              {goods.map((item) => (
                <div
                  key={item}
                  className="rounded-2xl border border-slate-200 bg-white p-5"
                >

                  <p className="font-semibold text-slate-800">
                    📦 {item}
                  </p>

                </div>
              ))}

            </div>

          </div>

        </section>
      )}

      {/* WHY LOADZY */}
      <section className="bg-white py-16">

        <div className="mx-auto max-w-7xl px-5 md:px-8">

          <div className="max-w-3xl">

            <p className="text-sm font-bold uppercase tracking-wider text-[#08A99F]">
              WHY LOADZY
            </p>

            <h2 className="mt-3 text-3xl font-extrabold text-[#10182D] md:text-4xl">
              Reliable Transport Enquiries from {locationName}
            </h2>

          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

            {[
              "Direct transport enquiry process",
              "Full load and part load options",
              "Multiple truck types available",
              "Household and commercial transport",
              "Industrial goods transport enquiries",
              "Return-load enquiries where available",
            ].map((item) => (
              <div
                key={item}
                className="rounded-2xl border border-slate-200 bg-slate-50 p-5"
              >

                <p className="font-semibold text-slate-800">

                  <span className="mr-2 text-[#08A99F]">
                    ✓
                  </span>

                  {item}

                </p>

              </div>
            ))}

          </div>

        </div>

      </section>

      {/* FAQ */}
      <section className="bg-slate-50 py-16">

        <div className="mx-auto max-w-4xl px-5 md:px-8">

          <p className="text-center text-sm font-bold uppercase tracking-wider text-[#08A99F]">
            FREQUENTLY ASKED QUESTIONS
          </p>

          <h2 className="mt-3 text-center text-3xl font-extrabold text-[#10182D] md:text-4xl">
            {locationName} Transport FAQs
          </h2>

          <div className="mt-10 space-y-4">

            {faqs.map((faq) => (
              <details
                key={faq.question}
                className="group rounded-2xl border border-slate-200 bg-white p-5"
              >

                <summary className="cursor-pointer list-none pr-6 font-bold text-[#10182D]">
                  {faq.question}
                </summary>

                <p className="mt-4 leading-7 text-slate-600">
                  {faq.answer}
                </p>

              </details>
            ))}

          </div>

        </div>

      </section>

      {/* FINAL CTA */}
      <section className="bg-[#10182D] py-16 text-white">

        <div className="mx-auto max-w-5xl px-5 text-center md:px-8">

          <p className="text-sm font-bold uppercase tracking-wider text-teal-400">
            LOADZY TRANSPORT
          </p>

          <h2 className="mt-4 text-3xl font-extrabold md:text-5xl">
            Need a Truck from {locationName}?
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-slate-300">
            Submit your transport enquiry with your pickup,
            delivery, service, truck type and pickup date.
            Availability and freight charges will be confirmed
            for your shipment.
          </p>

          <a
            href="#transport-enquiry"
            className="mt-8 inline-flex rounded-xl bg-[#08A99F] px-7 py-4 font-bold text-white transition hover:bg-teal-600"
          >
            Submit Transport Enquiry →
          </a>

        </div>

      </section>

      {/* FOOTER */}
      <section className="bg-[#10182D] pb-12 text-center">

        <p className="text-sm text-slate-400">
          LOADZY — MOVE. CONNECT. DELIVER.
        </p>

      </section>

    </main>
  );
}