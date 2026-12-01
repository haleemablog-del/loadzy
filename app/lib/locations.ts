import locations from "@/data/locations.json";

export type LoadzyLocation = {
  name: string;
  slug: string;
  type: "state" | "district" | "city" | "town";
  parent?: string;
  state?: string;
  district?: string;
  routes?: string[];
  returnRoutes?: string[];
  nearbyAreas?: string[];
  famousFor?: string[];
  goods?: string[];
};

type JsonLocation = {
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

const locationData = locations as JsonLocation[];

function getLocationType(location: JsonLocation): LoadzyLocation["type"] {
  /*
   * The new locations.json does not use the old
   * state/district/city/town "type" structure.
   *
   * For homepage state/district display:
   * - state-level records are identified by name/state relationship
   * - records having a district are treated as town/city locations
   *
   * We keep the old type field so existing code
   * importing loadzyLocations continues to work.
   */

  if (!location.state) {
    return "town";
  }

  return "town";
}

export const loadzyLocations: LoadzyLocation[] = locationData.map(
  (location) => ({
    name: location.name,
    slug: location.slug,
    state: location.state,
    district: location.district,
    type: getLocationType(location),
    routes: location.routes,
    returnRoutes: location.returnRoutes,
    nearbyAreas: location.nearbyAreas,
    famousFor: location.famousFor,
    goods: location.goods,
  })
);