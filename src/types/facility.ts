export type Facility = {
  id: string;
  name: string;
  address: string;
  location: {
    latitude: number;
    longitude: number;
  };
  facilities: string[];
};

export type FacilityInfoForSearchByName = Pick<
  Facility,
  "id" | "name" | "address" | "location"
>;
