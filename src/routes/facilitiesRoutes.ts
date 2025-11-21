import express from "express";
import {
  getFacilityByIdController,
  searchFacilitiesByNameController,
} from "../controllers/facilitiesController";

const facilitiesRoutes = express.Router();

facilitiesRoutes.get("/", searchFacilitiesByNameController);

facilitiesRoutes.get("/:id", getFacilityByIdController);

export default facilitiesRoutes;
