import { Router } from "express";
import { ComputadoraController } from "../controllers/ComputadoraController";

const router = Router();

router.get("/", ComputadoraController.getAll);
router.get("/:id", ComputadoraController.getById);
router.post("/", ComputadoraController.create);
router.put("/:id", ComputadoraController.update);
router.delete("/:id", ComputadoraController.delete);

export default router;
