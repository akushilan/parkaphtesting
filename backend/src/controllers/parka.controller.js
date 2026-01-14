import dotenv from 'dotenv';
dotenv.config();
import ParkaBooking from "../models/ParkaBooking.js";
import multer from "multer";
import Stripe from "stripe";


const stripeSecret = process.env.STRIPE_SECRET_KEY || "";
let stripe = null;

if (stripeSecret) {
  stripe = new Stripe(stripeSecret);
} else {
  console.warn("⚠️ STRIPE_SECRET_KEY is missing. Payment routes will not work.");
}

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads");
  },
  filename: function (req, file, cb) {
    const fileName = Date.now() + "-" + file.originalname;
    cb(null, fileName);
  }
});

const upload = multer({ storage: storage });


function build24Hours() {
  const hours = [];
  for (let h = 0; h < 24; h++) {
    const label = String(h).padStart(2, "0") + ":00";
    hours.push(label);
  }
  return hours;
}

function computeTotalAmount(times, vehicleType) {
  let total = 0;

  if (Array.isArray(times)) {
    times.forEach(function (time) {
      const hour = parseInt(time.split(":")[0], 10);

      const isRush =
        (hour >= 6 && hour < 8) ||
        (hour >= 11 && hour < 13);

      if (isRush) {
        total += 50;
      } else {
        total += 20;
      }
    });
  }

  if (vehicleType === "HYBRID") {
    total += 200;
  }

  return total;
}

export const available = async (req,res) => {
   const slot = req.query.slot;
  const date = req.query.date;

  if (!slot || !date) {
    return res.status(400).json({
      message: "slot and date are required"
    });
  }

  try {
    const bookings = await ParkaBooking.find({
      slotCode: slot,
      date: date,
      bookingStatus: "ACTIVE"
    });

    const bookedTimesSet = new Set();
    bookings.forEach(function (b) {
      if (Array.isArray(b.times)) {
        b.times.forEach(function (t) {
          bookedTimesSet.add(t);
        });
      }
    });

    const allHours = build24Hours();

    const hours = allHours.map(function (time) {
      return {
        time: time,
        available: !bookedTimesSet.has(time)
      };
    });

    res.json({
      slot: slot,
      date: date,
      hours: hours
    });
  } catch (err) {
    console.error("ERROR IN /availability:", err);
    res.status(500).json({ message: "Server error" });
  }
}

export const monthAvailable = async (req,res) => {
  const slot = req.query.slot;

  if (!slot) {
    return res.status(400).json({
      message: "slot is required"
    });
  }

  try {
    const allMonths2026 = [
      "February 2026",
      "March 2026",
      "April 2026",
      "May 2026",
      "June 2026",
      "July 2026",
      "August 2026",
      "September 2026",
      "October 2026",
      "November 2026",
      "December 2026"
    ];

    const bookings = await ParkaBooking.find({
      slotCode: slot,
      isMonthly: true,
      date: { $in: allMonths2026 },
      bookingStatus: "ACTIVE"
    });

    const bookedMonthsSet = new Set();
    bookings.forEach(function (b) {
      if (b.date) {
        bookedMonthsSet.add(b.date);
      }
    });

    const availableMonths = allMonths2026.filter(function (m) {
      return !bookedMonthsSet.has(m);
    });

    res.json({
      slot: slot,
      dates: availableMonths
    });
  } catch (err) {
    console.error("ERROR IN /monthly-availability:", err);
    res.status(500).json({ message: "Server error" });
  }
}

export const uploadLicense = async (req, res) => {
  upload.single("license")(req, res, function (err) {
    if (err) {
      console.error("ERROR IN /upload/license:", err);
      return res.status(500).json({ message: "Upload failed" });
    }

    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    const fileUrl = "/uploads/" + req.file.filename;

    res.json({
      message: "Upload successful",
      fileUrl: fileUrl
    });
  });
}

export const createPaymentIntent = async (req, res) => {
  if (!stripe) {
    return res.status(500).json({
      message: "Stripe is not configured on the server"
    });
  }

  const { amount, bookingId } = req.body;

  if (!amount || !bookingId) {
    return res
      .status(400)
      .json({ message: "amount and bookingId are required" });
  }

  try {
    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(amount * 100),
      currency: "php",
      metadata: {
        bookingId: String(bookingId)
      }
    });

    res.json({
      clientSecret: paymentIntent.client_secret
    });
  } catch (err) {
    console.error("ERROR IN /create-payment-intent:", err);
    res.status(500).json({ message: "Cannot create payment" });
  }
}

export const bookings = async (req, res) => {
  const body = req.body;

  const isMonthly = !!body.isMonthly;

  if (!body.slotCode || !body.date) {
    return res.status(400).json({
      message: "slotCode and date are required"
    });
  }

  if (!isMonthly) {
    if (!body.times || !Array.isArray(body.times) || body.times.length === 0) {
      return res.status(400).json({
        message: "times are required for hourly bookings"
      });
    }
  }

  try {
    if (isMonthly) {
      const existingMonthly = await ParkaBooking.findOne({
        slotCode: body.slotCode,
        date: body.date,
        isMonthly: true,
        bookingStatus: "ACTIVE"
      });

      if (existingMonthly) {
        return res.status(409).json({
          message: "This month is already booked for this slot"
        });
      }
    } else {
      const existing = await ParkaBooking.find({
        slotCode: body.slotCode,
        date: body.date,
        bookingStatus: "ACTIVE"
      });

      const bookedTimesSet = new Set();
      existing.forEach(function (b) {
        if (Array.isArray(b.times)) {
          b.times.forEach(function (t) {
            bookedTimesSet.add(t);
          });
        }
      });

      const conflictTimes = body.times.filter(function (t) {
        return bookedTimesSet.has(t);
      });

      if (conflictTimes.length > 0) {
        return res.status(409).json({
          message: "Some times are already booked for this slot",
          conflictTimes: conflictTimes
        });
      }
    }

    let totalAmount;

    if (isMonthly) {
      if (typeof body.totalAmount === "number") {
        totalAmount = body.totalAmount;
      } else {
        totalAmount = 25000;
      }
    } else {
      totalAmount = computeTotalAmount(body.times, body.vehicleType);
    }

    const booking = await ParkaBooking.create({
      slotCode: body.slotCode,
      date: body.date,
      times: isMonthly ? [] : body.times,
      name: body.name,
      contactNumber: body.contactNumber,
      secondaryNumber: body.secondaryNumber,
      emergencyName: body.emergencyName,
      emergencyNumber: body.emergencyNumber,
      vehicleType: body.vehicleType,
      plateNumber: body.plateNumber,
      licenseImageUrl: body.licenseImageUrl,
      isMonthly: isMonthly,
      totalAmount: totalAmount,
      bookingStatus: "ACTIVE"
    });

    res.status(201).json({
      message: "Booking created",
      data: booking
    });
  } catch (err) {
    console.error("ERROR IN /bookings:", err);
    res.status(500).json({ message: "Server error" });
  }
}

export const bookingsId = async (req, res) => {
  const id = req.params.id;

  try {
    const booking = await ParkaBooking.findById(id);
    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    res.json({ data: booking });
  } catch (err) {
    console.error("ERROR IN /bookings/:id:", err);
    res.status(500).json({ message: "Server error" });
  }
}

export const bookingsIdPayment = async (req,res) => {
  const id = req.params.id;

  try {
    const booking = await ParkaBooking.findByIdAndUpdate(
      id,
      { paymentStatus: "PAID" },
      { new: true }
    );

    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    res.json({ data: booking });
  } catch (err) {
    console.error("ERROR IN /bookings/:id/payment:", err);
    res.status(500).json({ message: "Server error" });
  }
}

export const bookingsIdCancel = async (req, res) => {
  const id = req.params.id;

  try {
    const booking = await ParkaBooking.findByIdAndUpdate(
      id,
      {
        bookingStatus: "INACTIVE",
        cancelledAt: new Date()
      },
      { new: true }
    );

    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    res.json({ data: booking });
  } catch (err) {
    console.error("ERROR IN /bookings/:id/cancel:", err);
    res.status(500).json({ message: "Server error" });
  }
}