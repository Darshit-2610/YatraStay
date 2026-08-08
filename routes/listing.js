const express = require("express");
const router = express.Router();
const warpAsync = require("../utils/warpAsync.js");
const { isLoggedIn, isOwner, validateListing } = require("../middleware.js");
const listingsController = require("../controllers/listings.js");
const multer = require('multer')
const { storage } = require("../cloudConfig.js");
const upload = multer({ storage });

router.route("/")
    .get(warpAsync(listingsController.index))
    .post(isLoggedIn,upload.single('listing[image]'), validateListing,  warpAsync(listingsController.createListing));

//New Route
router.get("/new", isLoggedIn, listingsController.renderNewForm);

router.route("/:id")
    .get(warpAsync(listingsController.showListing))
    .put(isLoggedIn, isOwner,upload.single('listing[image]'), validateListing, warpAsync(listingsController.updateListing))
    .delete(isLoggedIn, isOwner, warpAsync(listingsController.deleteListing));


//Edit Route
router.get("/:id/edit", isLoggedIn, isOwner, warpAsync(listingsController.renderEditForm));


module.exports = router;

