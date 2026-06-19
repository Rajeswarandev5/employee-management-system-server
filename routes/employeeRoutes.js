const express = require("express");

const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
  createEmployee,
  getEmployees,
  getEmployeeById,
  updateEmployee,
  deleteEmployee,
  getAnalytics,
} = require("../controllers/employeeController");

router.use(protect);
router.get("/analytics/summary", protect, getAnalytics);
router.route("/").post(createEmployee).get(getEmployees);

router
  .route("/:id")
  .get(getEmployeeById)
  .put(updateEmployee)
  .delete(deleteEmployee);

module.exports = router;
