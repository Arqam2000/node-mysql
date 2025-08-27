import { Router } from "express";
import { checkRoute } from "../controllers/check.controller.js";

const router = Router()

router.route("/").get(checkRoute)

export default router