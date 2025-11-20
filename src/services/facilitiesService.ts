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
  const normalizedNameQuery = nameQuery.toLowerCase();

  return facilities.filter((facility: Facility) =>
    facility.name.toLowerCase().includes(normalizedNameQuery)
  );
};
