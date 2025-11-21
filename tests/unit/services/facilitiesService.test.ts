import {
  getFacilityById,
  searchFacilitiesByName,
} from "../../../src/services/facilitiesService";
import { Facility } from "../../../src/types/facility";

describe("facilitiesService", () => {
  describe("getFacilityById", () => {
    it("returns a facility when id exists", () => {
      const facility = getFacilityById("facility-001") as Facility | undefined;

      expect(facility).toBeDefined();
      expect(facility?.id).toBe("facility-001");
      expect(facility?.name).toBe("City Fitness Central");
    });

    it("returns undefined when id does not exist", () => {
      const facility = getFacilityById("non-existent-id");

      expect(facility).toBeUndefined();
    });
  });

  describe("searchFacilitiesByName", () => {
    it("returns facilities that partially match the query", () => {
      const results = searchFacilitiesByName("City");

      expect(Array.isArray(results)).toBe(true);
      expect(results.length).toBeGreaterThan(0);

      const match = results.find((f: Facility) => f.id === "facility-001");

      expect(match).toBeDefined();
      expect(match?.name).toBe("City Fitness Central");
    });

    it("performs a case-insensitive search", () => {
      const results = searchFacilitiesByName("city fitness central");

      const match = results.find((f: Facility) => f.id === "facility-001");

      expect(match).toBeDefined();
      expect(match?.name).toBe("City Fitness Central");
    });

    it("returns an empty array when no facilities match", () => {
      const results = searchFacilitiesByName("NoSuchFacilityName");

      expect(Array.isArray(results)).toBe(true);
      expect(results).toHaveLength(0);
    });

    it("returns an empty array for empty or whitespace-only query", () => {
      expect(searchFacilitiesByName("")).toEqual([]);
      expect(searchFacilitiesByName("   ")).toEqual([]);
    });
  });
});
