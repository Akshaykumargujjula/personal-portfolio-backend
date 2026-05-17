const express = require("express");
const router = express.Router();
const {
  getExperiences,
  getExperience,
  createExperience,
  updateExperience,
  deleteExperience,
} = require("../controllers/experienceController");
const {
  experienceValidationRules,
  validate,
} = require("../middleware/validateRequest");

router
  .route("/")
  .get(getExperiences)
  .post(experienceValidationRules(), validate, createExperience);

router
  .route("/:id")
  .get(getExperience)
  .put(experienceValidationRules(), validate, updateExperience)
  .delete(deleteExperience);

module.exports = router;
