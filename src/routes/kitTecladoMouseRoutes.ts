import { Router } from "express";
import { KitTecladoMouseController } from "../controllers/KitTecladoMouseController";

const router = Router();

router.get("/", KitTecladoMouseController.getAll);
router.get("/:id", KitTecladoMouseController.getById);
router.post("/", KitTecladoMouseController.create);
router.put("/:id", KitTecladoMouseController.update);
router.delete("/:id", KitTecladoMouseController.delete);

export default router;
