import { Router } from "express";
import { ProyectorController } from "../controllers/ProyectorController";

const router = Router();

router.get("/", ProyectorController.getAll);
router.get("/:id", ProyectorController.getById);
router.post("/", ProyectorController.create);
router.put("/:id", ProyectorController.update);
router.delete("/:id", ProyectorController.delete);

export default router;
