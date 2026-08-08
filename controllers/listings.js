const Listing = require("../models/listing.js");
const maptilerClient = require("@maptiler/client");
const mapToken = process.env.MAPTILER_API_KEY || process.env.MAP_TOKEN;
maptilerClient.config.apiKey = mapToken;

// Index Route
module.exports.index = async (req, res) => {
    const allListings = await Listing.find({});
    res.render("listings/index.ejs", { allListings, pageTitle: "All Listings - YatraStay" });
};

// New Route
module.exports.renderNewForm = (req, res) => {
    res.render("listings/new.ejs", { pageTitle: "Add New Listing - YatraStay" });
};

// Show Route
module.exports.showListing = async (req, res) => {
    let { id } = req.params;
    const listing = await Listing.findById(id).populate({ path: "reviews", populate: { path: "author" } }).populate("owner");
    if (!listing) {
        req.flash("error", "Listing you requested for does not exist!");
        return res.redirect("/listings");
    }
    // console.log("Showing Listing: ", listing);
    res.render("listings/show.ejs", { listing, pageTitle: listing.title + " - YatraStay" });
};

// Create Route
module.exports.createListing = async (req, res, next) => {
    let result = await maptilerClient.geocoding.forward(req.body.listing.location);

    const newListing = new Listing(req.body.listing);
    newListing.owner = req.user._id;

    if (typeof req.file !== "undefined") {
        let url = req.file.path;
        let filename = req.file.filename;
        newListing.image = { url, filename };
    }
    
    if (result && result.features && result.features.length) {
        newListing.geometry = result.features[0].geometry;
    } else {
        newListing.geometry = { type: "Point", coordinates: [77.2090, 28.6139] };
    }

    let savedListing = await newListing.save();
    console.log("Saved Listing: ", savedListing);
    
    req.flash("success", "New Listing Created ");
    res.redirect("/listings");
};

// Edit Route
module.exports.renderEditForm = async (req, res) => {
    let { id } = req.params;
    const listing = await Listing.findById(id);
    if (!listing) {
        req.flash("error", "Listing you requested for edit that does not exist!");
        return res.redirect("/listings");
    }
    let originalImageUrl = listing.image.url;
    originalImageUrl = originalImageUrl.replace("/uploads", "/uploads/w_250");
    res.render("listings/edit.ejs", { listing, originalImageUrl, pageTitle: "Edit " + listing.title + " - YatraStay" });
};

// Update Route
module.exports.updateListing = async (req, res) => {
    let { id } = req.params;
    let result = await maptilerClient.geocoding.forward(req.body.listing.location);
    req.body.listing.geometry = result.features[0].geometry;
    let updatedListing = await Listing.findByIdAndUpdate(id, { ...req.body.listing });
    if (typeof req.file !== "undefined") {
        let url = req.file.path;
        let filename = req.file.filename;
        updatedListing.image = { url, filename };
    }
    await updatedListing.save();
    req.flash("success", "Listing Updated");
    res.redirect(`/listings/${id}`);
};

// Delete Route
module.exports.deleteListing = async (req, res) => {
    let { id } = req.params;
    let deletedListing = await Listing.findByIdAndDelete(id);
    console.log("⛔❌ Deleted Listing: ", deletedListing);
    req.flash("success", "Listing Deleted !");
    res.redirect("/listings");
};