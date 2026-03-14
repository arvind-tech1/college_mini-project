const express = require("express");
const router = express.Router();
const Listing = require("../models/listing.js");
const wrapAsync = require("../utils/wrapAsync.js");
const { isLoggedIn, isOwner, validateListing } = require("../middleware.js");

const listingcontroller = require("../controllers/listings.js");

const multer  = require('multer')
const { storage } = require("../cloudConfig.js");
const upload = multer({ storage })


//Index Route and create route
router.route("/")
.get(wrapAsync (listingcontroller.index))
.post(isLoggedIn, validateListing,upload.single('listing[image]'), wrapAsync(listingcontroller.createListing))

//New Route  
router.get("/new",isLoggedIn, listingcontroller.renderNewForm);

//Show Route, Update Route and Delete Route
router.route("/:id") 
.get(wrapAsync(listingcontroller.showListing))
.put(isLoggedIn,isOwner, validateListing, wrapAsync(listingcontroller.updateListing))
.delete(isLoggedIn,isOwner, wrapAsync(listingcontroller.destroyListing));

//edit route
router.get("/:id/edit",isLoggedIn,isOwner, wrapAsync(listingcontroller.renderEditForm));

module.exports = router;