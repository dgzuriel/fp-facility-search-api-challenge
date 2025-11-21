import {
  searchFacilitiesByName,
  getFacilityById,
} from "../services/facilitiesService";
import { Request, Response } from "express";
import { Facility, FacilityInfoForSearchByName } from "../types/facility";
import { sendError } from "../utils/responseHelpers";

export const searchFacilitiesByNameController = (
  req: Request,
  res: Response
) => {
  const nameQuery = req.query.query as string;
  if (!nameQuery?.trim()) {
    return sendError(res, 400, "Name query is required");
  }

  if (nameQuery.length < 2) {
    return sendError(res, 400, "Name query must be at least 2 characters long");
  }

  //TODO: auth check

  const results: FacilityInfoForSearchByName[] = searchFacilitiesByName(
    nameQuery
  ).map((facility) => ({
    id: facility.id,
    name: facility.name,
    address: facility.address,
    location: facility.location,
  }));

  return res.status(200).json(results);
};

export const getFacilityByIdController = (req: Request, res: Response) => {
  const id = req.params.id;
  if (!id?.trim()) {
    return sendError(res, 400, "ID is required");
  }

  //TODO: auth check

  const facility = getFacilityById(id);
  if (!facility) {
    return sendError(res, 404, "Facility not found");
  }
  return res.status(200).json(facility);
};
