const express = require("express");
const router = express.Router({mergeParams : true});
const {validateReview, isLoggedIn,isReviewAuthor} = require("../middleware.js");
const reviewController = require("../controllers/reviews.js");
const wrapAsync = require("../utils/wrapAsync.js");
const ExpressError = require("../utils/ExpressError.js");


//Reviews
//Post Review Route
router.post("/",
   isLoggedIn,
   validateReview,
   wrapAsync(reviewController.createReview));

// Delete Review Route
router.delete("/:reviewId",
  isLoggedIn,
  isReviewAuthor,
  wrapAsync(reviewController.destroyReview)
);

module.exports = router;