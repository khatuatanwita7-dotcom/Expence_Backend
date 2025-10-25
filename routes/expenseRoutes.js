import express from "express";
import Expense from "../models/Expense.js";

const router = express.Router();

// Add a new expense
router.post("/", async (req, res) => {
  try {
    const { date, month, personName, reason, amount } = req.body;
    const newExpense = new Expense({ date, month, personName, reason, amount });
    await newExpense.save();
    res.status(201).json({ message: "Expense added successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error adding expense", error });
  }
});

// Get all expenses or filter by month
router.get("/", async (req, res) => {
  try {
    const { month } = req.query;
    const filter = month ? { month: { $regex: new RegExp(month, "i") } } : {};
    const expenses = await Expense.find(filter).sort({ createdAt: -1 });
    res.json(expenses);
  } catch (error) {
    res.status(500).json({ message: "Error fetching expenses", error });
  }
});

export default router;
