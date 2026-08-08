const express = require("express");
const router = express.Router({mergeParams: true });
const warpAsync = require("../utils/warpAsync.js");
const ExpressError = require("../utils/ExpressError.js");
const Review = require("../models/review.js");
const Listing = require("../models/listing.js");
const { isLoggedIn, isReviewAuthor, validateReview } = require("../middleware.js");
const reviewsController = require("../controllers/reviews.js");


//Reviews
//post Reviews route
router.post("/",isLoggedIn, validateReview, warpAsync(reviewsController.createReview));

// delete Reviews route
router.delete("/:reviewId",isLoggedIn,isReviewAuthor, warpAsync(reviewsController.deleteReview));

module.exports = router;