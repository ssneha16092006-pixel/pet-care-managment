import express from "express";
import { createOwner, getAllOwners } from "../controllers/ownerController.js";

const router = express.Router();

router.post("/", createOwner);
router.get("/", getAllOwners);

export default router;


