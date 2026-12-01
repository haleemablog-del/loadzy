import type { Metadata } from "next";
import { notFound } from "next/navigation";

import LocationTransportPage from "@/app/components/LocationTransportPage";
import LocationTransportForm from "@/app/components/LocationTransportForm";

import locations from "@/data/locations.json";

type Location = {
  name: string;
  slug: string;
  state: string;
  district?: string;
  routes?: string[];
  returnRoutes?: string[];
  nearbyAreas?: string[];
  famousFor?: string[];
  goods?: string[];
};

const locationData = locations as Location[];

const locationMap = new Map(
  locationData.map((location) => [location.slug, location])
);

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

export const revalidate = 3600;

function getLocation(slug: string): Location | undefined {
  const normalizedSlug = slug.trim().toLowerCase();

  const stateSlugMap: Record<string, string> = {
    "arunachal-pradesh": "Arunachal Pradesh",
    assam: "Assam",
    bihar: "Bihar",
    chandigarh: "Chandigarh",
    chhattisgarh: "Chhattisgarh",
    goa: "Goa",
    gujarat: "Gujarat",
    haryana: "Haryana",
    "himachal-pradesh": "Himachal Pradesh",
    jharkhand: "Jharkhand",
    "madhya-pradesh": "Madhya Pradesh",
    maharashtra: "Maharashtra",
    manipur: "Manipur",
    meghalaya: "Meghalaya",
    mizoram: "Mizoram",
    nagaland: "Nagaland",
    odisha: "Odisha",
    punjab: "Punjab",
    rajasthan: "Rajasthan",
    sikkim: "Sikkim",
    tripura: "Tripura",
    "uttar-pradesh": "Uttar Pradesh",
    uttarakhand: "Uttarakhand",
    "west-bengal": "West Bengal",
    delhi: "Delhi",
    ladakh: "Ladakh",
    puducherry: "Puducherry",
    "jammu-and-kashmir": "Jammu",
    "dadra-and-nagar-haveli-and-daman-and-diu":
      "Daman and Diu",
  };

  const stateName = stateSlugMap[normalizedSlug];

  if (stateName) {
    const excludedStates = [
      "Karnataka",
      "Kerala",
      "Telangana",
      "Andhra Pradesh",
      "Tamil Nadu",
    ];

    if (
      excludedStates.some(
        (state) =>
          state.toLowerCase() === stateName.toLowerCase()
      )
    ) {
      return undefined;
    }

    const stateLocations = locationData.filter(
      (location) =>
        String(location.state ?? "")
          .trim()
          .toLowerCase() === stateName.toLowerCase()
    );

    if (stateLocations.length === 0) {
      return undefined;
    }

    const destinations = Array.from(
      new Set(
        stateLocations
          .flatMap((location) => location.routes ?? [])
          .map((value) => String(value).trim())
          .filter(Boolean)
      )
    );

    const returnRoutes = Array.from(
      new Set(
        stateLocations
          .flatMap((location) => location.returnRoutes ?? [])
          .map((value) => String(value).trim())
          .filter(Boolean)
      )
    );

    const nearbyAreas = Array.from(
      new Set(
        stateLocations
          .map((location) => String(location.name ?? "").trim())
          .filter(Boolean)
      )
    );

    return {
      name: stateName,
      slug: normalizedSlug,
      state: stateName,
      routes: destinations,
      returnRoutes,
      nearbyAreas,
    };
  }

  // Normal location page
  const exactMatch = locationMap.get(normalizedSlug);

  if (exactMatch) {
    return exactMatch;
  }

  return undefined;
}

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { slug } = await params;

  const location = getLocation(slug);

  if (!location) {
    return {
      title: "Transport Service | LOADZY",
      description:
        "Goods transport and truck booking services with LOADZY.",
    };
  }

  const pageUrl =
    `https://www.loadzyinfra.in/${location.slug}`;

  return {
    title:
      `${location.name} Transport Service | Truck Booking | LOADZY`,

    description:
      `Find goods transport and truck booking options in ${location.name}. Explore full load, part load, commercial transport, household shifting and packers and movers with LOADZY.`,

    keywords: [
      `${location.name} transport service`,
      `${location.name} truck booking`,
      `${location.name} goods transport`,
      `${location.name} lorry booking`,
      `${location.name} full load transport`,
      `${location.name} part load transport`,
      `${location.name} house shifting`,
      `${location.name} packers and movers`,
    ],

    alternates: {
      canonical: pageUrl,
    },

    openGraph: {
      title:
        `${location.name} Transport Service | Truck Booking | LOADZY`,

      description:
        `Submit a truck booking or goods transport enquiry from ${location.name}.`,

      url: pageUrl,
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

export default async function LocationPage({
  params,
}: Props) {
  const { slug } = await params;

  const location = getLocation(slug);

  if (!location) {
    notFound();
  }

  return (
    <LocationTransportPage
      location={location}
      form={
        <LocationTransportForm
          location={location}
        />
      }
    />
  );
}