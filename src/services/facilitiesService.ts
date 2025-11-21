/**
 * Service for facilities data operations
 */

import facilities from "../assets/facilities.json";
import { Facility } from "../types/facility";

const facilitiesMapById = new Map<string, Facility>(
  facilities.map((facility) => [facility.id, facility])
);

export const getFacilityById = (id: string): Facility | undefined => {
  return facilitiesMapById.get(id);
};

export const searchFacilitiesByName = (nameQuery: string): Facility[] => {
  const normalisedNameQuery = nameQuery.toLowerCase().trim();

  // if the query is empty, return an empty array.
  // this is to prevent a bug where an empty string would return all facilities
  if (!normalisedNameQuery.length) {
    return [];
  }

  return facilities.filter((facility: Facility) =>
    facility.name.toLowerCase().includes(normalisedNameQuery)
  );
};
