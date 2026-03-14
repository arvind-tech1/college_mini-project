const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const Review = require("../models/review.js");
const Listing = require("../models/listing.js");
const { validateReview, isLoggedIn, isReviewOwner } = require("../middleware.js");

const reviewController = require("../controllers/reviews.js");
//reviews post route
router.post("/listings/:id/reviews",isLoggedIn,validateReview, wrapAsync(reviewController.createReview));
//reviews delete route
router.post("/listings/:id/revies/:reviewId", isLoggedIn, isReviewOwner, wrapAsync(reviewController.deleteReview));

module.exports = router;