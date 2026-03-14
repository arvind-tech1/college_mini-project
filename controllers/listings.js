const Listing = require("../models/listing.js");


module.exports.index =async (req, res) => {
  const allListings = await Listing.find({});
  res.render("listings/index.ejs",{ allListings });
};

module.exports.renderNewForm = (req, res) => {
  res.render("listings/new.ejs");
};

module.exports.createListing = async (req, res, next) => {
 let url= req.file.path;
 let filename = req.file.filename;
 req.body.listing.image = { url, filename };
  const newListing = new Listing(req.body.listing);
  newListing.owner = req.user._id;
  newListing.image = { url, filename };
    await newListing.save();
    req.flash("success", "Successfully created a new listing!");
    res.redirect("/listings");
};

module.exports.showListing = async (req, res) => {

  let { id } = req.params;
  // populate reviews so we can access review.comment and review.rating in the template
  const listing = await Listing.findById(id)
  .populate({
    path:'reviews',
    populate: {
      path:'author' ,
  },
  })
  .populate('owner'); // Populate the owner of the listing,

  if (!listing) {
    req.flash("error", "Cannot find that listing!");
    return res.redirect("/listings");
  }
  console.log(listing);
  console.log(listing.reviews);
  res.render("listings/show.ejs", { listing });
};

module.exports.renderEditForm = async (req, res) => {
  let { id } = req.params;
  const listing = await Listing.findById(id);
  res.render("listings/edit.ejs", { listing });
};

module.exports.updateListing= async (req, res) => {
  let { id } = req.params;
  let listing = req.body.listing;
  await Listing.findByIdAndUpdate(id, { ...listing });
  req.flash("success", "Successfully updated the listing!");
  res.redirect(`/listings/${id}`);
};

module.exports.destroyListing = async (req, res) => {
  let { id } = req.params;
  let deletedListing = await Listing.findByIdAndDelete(id);
  req.flash("success", "Successfully deleted the listing!");
  res.redirect("/listings");
};
