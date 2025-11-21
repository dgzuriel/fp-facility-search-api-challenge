import express from "express";
import {
  getFacilityByIdController,
  searchFacilitiesByNameController,
} from "../controllers/facilitiesController";
import { authMiddleware } from "../middlewares/authMiddleware";

const facilitiesRoutes = express.Router();

facilitiesRoutes.get("/", authMiddleware, searchFacilitiesByNameController);

facilitiesRoutes.get("/:id", authMiddleware, getFacilityByIdController);

export default facilitiesRoutes;
