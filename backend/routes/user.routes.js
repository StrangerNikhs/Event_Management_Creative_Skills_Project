import { Router } from "express";
import {
  registerUser,
  loginUser,
  logoutUser,
  refreshAccessToken,
  Connection,
  addevent,
  getEventData,
  updateEvent,
} from "../controllers/index.controllers.js";
import { verifyJwtUser } from "../middlewares/auth.middleware.js";

const router = Router();

router.route("/register").post(registerUser);
router.route("/login").post(loginUser);
router.route("/logout").post(verifyJwtUser, logoutUser);
router.route("/refresh-token").post(refreshAccessToken);
router.route("/checkconnection").get(Connection);
router.route("/addeventdata").post(addevent);
router.route("/getEvents").get(getEventData);
router.route("/:id").put(updateEvent);
export default router;
