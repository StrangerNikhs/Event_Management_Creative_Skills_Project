import mongoose from "mongoose";
import Schema from "mongoose";

const userSchema = new Schema(
  {
    username: {
      type: String,
    },
    email: {
      type: String,
      unique: true,
      required: true,
    },
    password: {
      type: String,
      required: true,
    },
    refreshToken: {
      type: String,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

export const User = mongoose.model("User", userSchema);

const eventSchema = new Schema(
  {
    eventName: {
      type: String,
    },
    location: {
      type: String,
    },
    availableSeat: {
      type: Number,
    },
    date: {
      type: Date,
    },
  },
  {
    timestamps: true,
  }
);

export const Event = mongoose.model("Event", eventSchema);
