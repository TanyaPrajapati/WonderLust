const express =require("express");
const router = express.Router();
const wrapAsync=require("../utils/wrapAsync.js");
const Listing=require("../models/listing.js");
const{isLoggedIn, isOwner,validateListing}=require("../middleware.js");
const User = require("../models/user");
const listingController=require("../controllers/listings.js");

const multer=require("multer");
const {storage}=require("../cloudConfig.js")
const upload=multer({storage});

router.route("/")
.get(wrapAsync(listingController.index))
.post(
    isLoggedIn,
    // validateListing, 
    upload.single("listing[image]"),
    wrapAsync (listingController.createListing)
);


//new route
router.get("/new",isLoggedIn,listingController.renderNewform);

//search route
router.get("/", async (req, res) => {
  const { sort } = req.query;

  let sortOption = {};

  if (sort === "price_asc") {
    sortOption.price = 1;
  } 
  else if (sort === "price_desc") {
    sortOption.price = -1;
  }

  const allListings = await Listing.find({}).sort(sortOption);

  res.render("listings/index", { allListings });
});



 
//sorting route
router.get("/", async (req, res) => {
  const { sort } = req.query;
  let allListings;

  if (sort === "low") {
    allListings = await Listing.find({}).sort({ price: 1 });
  } 
  else if (sort === "high") {
    allListings = await Listing.find({}).sort({ price: -1 });
  } 
  else {
    allListings = await Listing.find({});
  }

  res.render("listings/index", { allListings });
});



router.route("/:id")
.get(wrapAsync(listingController.showListing))
.put(isLoggedIn,isOwner,upload.single("listing[image]"),
    validateListing,wrapAsync(listingController.updateListing))
.delete(isLoggedIn,isOwner, wrapAsync(listingController.destroyListing));










//edit 

router.get("/:id/edit",isLoggedIn,isOwner, wrapAsync(listingController.renderEditForm));


module.exports=router;