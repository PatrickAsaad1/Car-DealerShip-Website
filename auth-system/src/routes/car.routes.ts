import { Router } from "express";
import { listCars } from "../controllers/car.controller";

const router = Router();

router.get("/", listCars);

export default router;
