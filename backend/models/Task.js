const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema(
  {
    // The task name; required and trimmed to remove surrounding spaces.
    title: {
      type: String,
      required: true,
      trim: true,
    },

    // Optional details describing the task.
    description: {
      type: String,
    },

    // The task's progress; new tasks start as Pending.
    status: {
      type: String,
      enum: ["Pending", "In Progress", "Completed"],
      default: "Pending",
    },

    // How important the task is; defaults to Medium.
    priority: {
      type: String,
      enum: ["Low", "Medium", "High"],
      default: "Medium",
    },

    // Optional date by which the task should be completed.
    dueDate: {
      type: Date,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Task", taskSchema);