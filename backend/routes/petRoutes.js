import express from "express";
import { createPet, getAllPets, deletePet } from "../controllers/petController.js";

const router = express.Router();

router.post("/", createPet);
router.get("/", getAllPets);
router.delete("/:id", deletePet);

export default router;




