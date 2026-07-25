const express = require("express");
const router = express.Router();

const { homeController } = require("../controllers/homeController");
const { aboutController } = require("../controllers/aboutController");
const { contactController } = require("../controllers/contactController");
const { servicesController } = require("../controllers/servicesController");

router.get("/", homeController);
router.get("/about", aboutController);
router.get("/contact", contactController);
router.get("/services", servicesController);

module.exports = router;