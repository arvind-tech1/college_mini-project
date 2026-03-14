const Listing = require("../models/listing.js");
const Review = require("../models/review.js");

module.exports.createReview = async (req, res)=> {
 console.log(req.params.id);
  let listing= await Listing.findById(req.params.id);
 let newReview= new Review(req.body.review);
 newReview.author = req.user._id; // Set the author of currently logged-in user

  // Save review first, then store its _id reference on the listing
  await newReview.save();
  listing.reviews.push(newReview._id);
  await listing.save();

  
  console.log("newReview saved");
 req.flash("success", "Successfully added a new review!");

  res.redirect(`/listings/${listing._id}`);

};

module.exports.deleteReview = async (req, res)=> {
  let {id, reviewId}= req.params;
  await Listing.findByIdAndUpdate(id, { $pull: { reviews: reviewId } });
  await Review.findByIdAndDelete(reviewId);
  req.flash("success", "Successfully deleted the review!");
  res.redirect(`/listings/${id}`);
};