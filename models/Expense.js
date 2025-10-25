import mongoose from "mongoose";

const expenseSchema = new mongoose.Schema({
  date: { type: String, required: true },
  month: { type: String, required: true },
  personName: { type: String, required: true },
  reason: { type: String, required: true },
  amount: { type: Number, required: true }, // 💰 Added amount field
}, { timestamps: true });

const Expense = mongoose.model("Expense", expenseSchema);
export default Expense;
