import mongoose from "mongoose";

const ParkaBookingSchema = new mongoose.Schema(
  {
    slotCode: { type: String, required: true },
    date: { type: String, required: true },
    times: { type: [String], default: [] },

    name: { type: String, required: true },
    contactNumber: { type: String, required: true },
    secondaryNumber: { type: String, default: "" },

    emergencyName: { type: String, required: true },
    emergencyNumber: { type: String, required: true },

    vehicleType: { type: String, required: true },
    plateNumber: { type: String, required: true },

    licenseImageUrl: { type: String, required: true },

    isMonthly: { type: Boolean, default: false },

    totalAmount: { type: Number, required: true, default: 0 },

    paymentStatus: {
      type: String,
      enum: ["PENDING", "PAID", "FAILED"],
      default: "PENDING",
    },

    bookingStatus: {
      type: String,
      enum: ["ACTIVE", "INACTIVE"],
      default: "ACTIVE",
    },

    paymentIntentId: { type: String, default: "" },
    paymentMethod: { type: String, default: "" },

    cancelledAt: { type: Date, default: null },
  },
  { timestamps: true }
);

const ParkaBooking = mongoose.model("ParkaBooking", ParkaBookingSchema);

export default ParkaBooking;
