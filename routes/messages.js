import express from "express";
import { encryptMessage } from "../controllers/messages.js";

const router = express.Router();

router.route("/encrypt")
    .post(encryptMessage);

export default router;
