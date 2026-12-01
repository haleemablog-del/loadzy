import Link from "next/link";
import { loadzyLocations } from "@/app/lib/locations";

export const metadata = {
  title: "Truck Transport Across India | States & Union Territories | LOADZY",
  description:
    "Explore truck transport, freight and logistics services across Indian states and Union Territories with LOADZY.",
};

export default function StatesPage() {
  const stateCards = [
    // =========================
    // STATES
    // =========================

    { name: "Andhra Pradesh", slug: "andhra-pradesh" },
    { name: "Arunachal Pradesh", slug: "arunachal-pradesh" },
    { name: "Assam", slug: "assam" },
    { name: "Bihar", slug: "bihar" },
    { name: "Chhattisgarh", slug: "chhattisgarh" },
    { name: "Goa", slug: "goa" },
    { name: "Gujarat", slug: "gujarat" },
    { name: "Haryana", slug: "haryana" },
    { name: "Himachal Pradesh", slug: "himachal-pradesh" },
    { name: "Jharkhand", slug: "jharkhand" },
    { name: "Karnataka", slug: "karnataka" },
    { name: "Kerala", slug: "kerala" },
    { name: "Madhya Pradesh", slug: "madhya-pradesh" },
    { name: "Maharashtra", slug: "maharashtra" },
    { name: "Manipur", slug: "manipur" },
    { name: "Meghalaya", slug: "meghalaya" },
    { name: "Mizoram", slug: "mizoram" },
    { name: "Nagaland", slug: "nagaland" },
    { name: "Odisha", slug: "odisha" },
    { name: "Punjab", slug: "punjab" },
    { name: "Rajasthan", slug: "rajasthan" },
    { name: "Sikkim", slug: "sikkim" },
    { name: "Tamil Nadu", slug: "tamil-nadu" },
    { name: "Telangana", slug: "telangana" },
    { name: "Tripura", slug: "tripura" },
    { name: "Uttar Pradesh", slug: "uttar-pradesh" },
    { name: "Uttarakhand", slug: "uttarakhand" },
    { name: "West Bengal", slug: "west-bengal" },

    // =========================
    // UNION TERRITORIES
    // =========================

    { name: "Chandigarh", slug: "chandigarh" },

    {
      name: "Dadra and Nagar Haveli and Daman and Diu",
      slug: "dadra-and-nagar-haveli-and-daman-and-diu",
    },

    { name: "Delhi", slug: "delhi" },
    { name: "Jammu and Kashmir", slug: "jammu-and-kashmir" },
    { name: "Ladakh", slug: "ladakh" },
    { name: "Puducherry", slug: "puducherry" },
  ];

  return (
    <main className="min-h-screen bg-white">
      {/* HEADER */}
      <section className="mx-auto max-w-7xl px-5 pb-8 pt-16 md:px-8">
        <div className="text-center">
          <p className="font-black uppercase tracking-[0.15em] text-[#08a99f]">
            INDIA TRUCK TRANSPORT NETWORK
          </p>

          <h1 className="mt-2 text-3xl font-black text-[#062B55] md:text-5xl">
            Truck Transport Across India
          </h1>

          <p className="mx-auto mt-4 max-w-3xl text-slate-600">
            Explore truck transport services, districts, cities and towns
            across Indian states and Union Territories.
          </p>
        </div>
      </section>

      {/* STATE CARDS */}
      <section className="mx-auto max-w-7xl px-5 pb-20 md:px-8">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {stateCards.map((state) => {
            const stateLocations = loadzyLocations.filter((location) => {
              const locationState = String(
                (location as unknown as { state?: string }).state ?? ""
              )
                .trim()
                .toLowerCase();

              const cardState = state.name.trim().toLowerCase();

              if (
                state.name ===
                "Dadra and Nagar Haveli and Daman and Diu"
              ) {
                return (
                  locationState === "daman and diu" ||
                  locationState ===
                    "dadra and nagar haveli and daman and diu"
                );
              }

              if (state.name === "Jammu and Kashmir") {
                return (
                  locationState === "jammu" ||
                  locationState === "jammu and kashmir"
                );
              }

              return locationState === cardState;
            });

            const districtNames = Array.from(
              new Set(
                stateLocations
                  .filter((location) => {
                    const name = String(location.name ?? "").trim();
                    const type = String(location.type ?? "")
                      .trim()
                      .toLowerCase();

                    if (state.name === "Jammu and Kashmir") {
                      return (
                        type === "district" &&
                        name.toLowerCase() !== "jammu"
                      );
                    }

                    return type === "district";
                  })
                  .map((location) => location.name.trim())
                  .filter(Boolean)
              )
            );

            const hasDistrictData = districtNames.length > 0;

            return (
              <div
                key={state.slug}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >

                {/* STATE NAME */}
                <h2 className="mt-4 text-2xl font-black text-[#062B55]">
                  {state.name}
                </h2>

                {/* DESCRIPTION */}
                <p className="mt-2 text-sm leading-6 text-slate-500">
                  Truck transport, freight and logistics services
                  across {state.name}.
                </p>

                {/* DISTRICTS */}
                <div className="mt-4">
                  <div className="mb-2 flex items-center justify-between">
                    <span className="text-xs font-black uppercase tracking-wider text-[#08a99f]">
                      Districts
                    </span>

                    <span className="text-xs font-bold text-slate-500">
                      {hasDistrictData
                        ? `${districtNames.length} districts`
                        : `${stateLocations.length} locations`}
                    </span>
                  </div>

                  <div className="max-h-48 overflow-y-auto rounded-xl bg-slate-50 p-3">
                    {hasDistrictData ? (
                      <div className="flex flex-wrap gap-2">
                        {districtNames.map((districtName) => {
                          const districtLocation = stateLocations.find(
                            (location) =>
                              String(
                                (
                                  location as unknown as {
                                    district?: string;
                                  }
                                ).district ?? ""
                              )
                                .trim()
                                .toLowerCase() ===
                              districtName.toLowerCase()
                          );

                          const districtSlug =
                            districtLocation?.slug;

                          return districtSlug ? (
                            <Link
                              key={districtName}
                              href={`/${districtSlug}`}
                              className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-[#062B55] transition hover:border-[#08a99f] hover:bg-teal-50 hover:text-[#08a99f]"
                            >
                              {districtName}
                            </Link>
                          ) : (
                            <span
                              key={districtName}
                              className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-[#062B55]"
                            >
                              {districtName}
                            </span>
                          );
                        })}
                      </div>
                    ) : (
                      <div className="flex flex-wrap gap-2">
                        {stateLocations.slice(0, 20).map((location) => (
                          <Link
                            key={location.slug}
                            href={`/${location.slug}`}
                            className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-[#062B55] transition hover:border-[#08a99f] hover:bg-teal-50 hover:text-[#08a99f]"
                          >
                            {location.name}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* STATE PAGE */}
                <Link
                  href={`/${state.slug}`}
                  className="mt-5 inline-block font-black text-teal-600 hover:text-teal-700"
                >
                  Explore {state.name} →
                </Link>
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
}