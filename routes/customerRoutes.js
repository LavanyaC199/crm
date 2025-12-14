const express = require("express");
const Customer = require("../models/Customer");

const router = express.Router();

// CREATE
router.post("/", async (req, res) => {
  const customer = new Customer(req.body);
  await customer.save();
  res.json(customer);
});

// READ
router.get("/", async (req, res) => {
  const customers = await Customer.find();
  res.json(customers);
});

// DELETE
router.delete("/:id", async (req, res) => {
  await Customer.findByIdAndDelete(req.params.id);
  res.json({ message: "Customer deleted" });
});

module.exports = router;
