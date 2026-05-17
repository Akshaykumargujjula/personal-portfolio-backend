const express = require("express");
const router = express.Router();
const {
  getProjects,
  getProject,
  createProject,
  updateProject,
  deleteProject,
} = require("../controllers/projectController");
const {
  projectValidationRules,
  validate,
} = require("../middleware/validateRequest");

router
  .route("/")
  .get(getProjects)
  .post(projectValidationRules(), validate, createProject);

router
  .route("/:id")
  .get(getProject)
  .put(projectValidationRules(), validate, updateProject)
  .delete(deleteProject);

module.exports = router;
