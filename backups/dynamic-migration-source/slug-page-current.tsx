import fs from "node:fs/promises";
import path from "node:path";
import type { Metadata } from "next";
import Link from "next/link";
import TransportEnquiryForm from "./TransportEnquiryForm";

type Location = {
  name: string;
  slug: string;
  state?: string;
  district?: string;
  routes?: string[];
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

async function getLocation(slug: string): Promise<Location | undefined> {
  const locations = await getLocations();
  return locations.find((location) => location.slug === slug);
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
      title: "Transport Services | Loadzy",
      description:
        "Loadzy provides truck transport, full load, part load and logistics services across India.",
    };
  }

  const locationName = location.name;

  const locationArea = [
    location.district,
    location.state,
  ]
    .filter(Boolean)
    .join(", ");

  const title = `${locationName} Transport Services | Loadzy`;

  const description =
    `Book reliable truck transport from ${locationName}` +
    `${locationArea ? `, ${locationArea}` : ""}. ` +
    `Loadzy connects customers with truck owners for full load, part load, ` +
    `household shifting, industrial and commercial transport.`;

  const canonicalUrl =
    `https://www.loadzyinfra.in/${location.slug}`;

  return {
    title,
    description,

    alternates: {
      canonical: canonicalUrl,
    },

    openGraph: {
      title,
      description,
      url: canonicalUrl,
      type: "website",
    },
  };
}

export default async function LocationTransportPage({
  params,
}: PageProps) {
  const { slug } = await params;

  const location = await getLocation(slug);

  if (!location) {
    return (
      <main className="min-h-screen bg-[#10182D] px-6 py-20 text-center text-white">
        <h1 className="text-3xl font-bold">
          Transport location not found
        </h1>

        <p className="mt-4 text-slate-400">
          The requested transport location could not be found.
        </p>

        <Link
          href="/"
          className="mt-8 inline-block rounded-xl bg-[#08A99F] px-6 py-3 font-semibold"
        >
          Go to Loadzy
        </Link>
      </main>
    );
  }

  const locationName = location.name;

  const services = [
    "Truck Transport",
    "Full Load Transport",
    "Part Load Transport",
    "Household Shifting",
    "Packers & Movers",
    "Industrial Transport",
    "Commercial Transport",
    "Fruits & Vegetables Transport",
  ];

  const destinations =
    location.routes && location.routes.length > 0
      ? location.routes.slice(0, 20)
      : [
          "Chennai",
          "Bengaluru",
          "Hyderabad",
          "Coimbatore",
          "Madurai",
        ];

  return (
    <main className="min-h-screen bg-[#10182D] text-white">
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_0.8fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-teal-400">
              LOADZY TRANSPORT SERVICES
            </p>

            <h1 className="mt-4 text-4xl font-extrabold leading-tight sm:text-5xl">
              Transport Services in {locationName}
            </h1>

            <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-300">
              Looking for reliable truck transport from {locationName}?
              Loadzy helps customers find transport solutions for full
              loads, part loads, household shifting, industrial goods,
              commercial goods and more.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {services.map((service) => (
                <div
                  key={service}
                  className="rounded-xl border border-white/10 bg-white/[0.05] p-4"
                >
                  <p className="font-semibold">{service}</p>
                </div>
              ))}
            </div>

            <section className="mt-10">
              <h2 className="text-2xl font-bold">
                Popular Transport Routes from {locationName}
              </h2>

              <div className="mt-4 flex flex-wrap gap-3">
                {destinations.map((destination) => (
                  <span
                    key={destination}
                    className="rounded-full border border-white/10 bg-white/[0.05] px-4 py-2 text-sm text-slate-300"
                  >
                    {locationName} → {destination}
                  </span>
                ))}
              </div>
            </section>

            <section className="mt-10">
              <h2 className="text-2xl font-bold">
                Why Choose Loadzy?
              </h2>

              <div className="mt-5 space-y-3 text-slate-300">
                <p>
                  ✓ Direct connection between customers and truck owners.
                </p>
                <p>
                  ✓ Full load and part load transport options.
                </p>
                <p>
                  ✓ No unnecessary broker involvement.
                </p>
                <p>
                  ✓ Transport enquiry submitted directly to Loadzy.
                </p>
                <p>
                  ✓ Multiple vehicle types available based on requirement.
                </p>
              </div>
            </section>
          </div>

          <div>
            <TransportEnquiryForm
  locationName={locationName}
  locationSlug={location.slug}
  defaultPickup={locationName}
/>
          </div>
        </div>
      </section>
    </main>
  );
}