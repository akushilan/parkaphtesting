import express from "express";
import { protect } from "../middlewares/auth.middleware.js";
import {
  available,
  monthAvailable,
  uploadLicense,
  createPaymentIntent,
  bookings,
  bookingsId,
  bookingsIdPayment,
  bookingsIdCancel
  } from "../controllers/parka.controller.js";

const router = express.Router();

router.use("/uploads", express.static("uploads"));

router.get("/availability", available);

router.get("/monthly-availability", monthAvailable);

router.post("/upload/license", uploadLicense);

router.post("/create-payment-intent", createPaymentIntent);

router.post("/bookings", bookings);

router.get("/bookings/:id", bookingsId);

router.patch("/bookings/:id/payment", bookingsIdPayment);

router.patch("/bookings/:id/cancel", bookingsIdCancel);

export default router;
