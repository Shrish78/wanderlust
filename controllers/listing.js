const Listing = require("../models/listing");

// Free OpenStreetMap (Nominatim) Geocoding Helper
async function getCoordinates(location) {
    try {
        const response = await fetch(
            `https://openstreetmap.org{encodeURIComponent(location)}&limit=1`,
            {
                headers: {
                    "User-Agent": "WanderlustProject/1.0"
                }
            }
        );
        const data = await response.json();
        if (data && data.length > 0) {
            // GeoJSON format: [longitude, latitude]
            return [parseFloat(data[0].lon), parseFloat(data[0].lat)];
        }
    } catch (err) {
        console.log("Geocoding error:", err);
    }
    return [77.2090, 28.6139]; // Default fallback: New Delhi
}

// Index (with Search & Category Filter)
module.exports.index = async (req, res) => {
    const { category, search } = req.query;
    let filter = {};

    if (category) {
        filter.category = category;
    } else if (search && search.trim() !== "") {
        filter.$or = [
            { title: { $regex: search, $options: "i" } },
            { location: { $regex: search, $options: "i" } },
            { country: { $regex: search, $options: "i" } },
        ];
    }

    const allListings = await Listing.find(filter);
    res.render("listings/index.ejs", { allListings });
};

// Render New Form
module.exports.renderNewForm = (req, res) => {
    res.render("listings/new.ejs");
};

// Show Listing
module.exports.showListing = async (req, res) => {
    let { id } = req.params;
    const listing = await Listing.findById(id)
        .populate({
            path: "reviews",
            populate: { path: "author" },
        })
        .populate("owner");
    if (!listing) {
        req.flash("error", "Listing you requested for does not exist!");
        return res.redirect("/listings");
    }
    res.render("listings/show.ejs", { listing });
};

// Create Listing (with Image Upload + Map Coordinates)
module.exports.createListing = async (req, res, next) => {
    const coords = await getCoordinates(`${req.body.listing.location}, ${req.body.listing.country}`);

    let url = req.file.path;
    let filename = req.file.filename;

    const newListing = new Listing(req.body.listing);
    newListing.owner = req.user._id;
    newListing.image = { url, filename };
    newListing.geometry = { type: "Point", coordinates: coords };

    await newListing.save();

    req.flash("success", "New Listing Created!");
    res.redirect("/listings");
};

// Render Edit Form
module.exports.renderEditForm = async (req, res) => {
    let { id } = req.params;
    const listing = await Listing.findById(id);
    if (!listing) {
        req.flash("error", "Listing you requested for does not exist!");
        return res.redirect("/listings");
    }
    let originalImageUrl = listing.image.url;
    originalImageUrl = originalImageUrl.replace("/upload", "/upload/w_250");
    res.render("listings/edit.ejs", { listing, originalImageUrl });
};

// Update Listing (with Optional New Image + Map Coordinates)
module.exports.updateListing = async (req, res) => {
    let { id } = req.params;
    let listing = await Listing.findByIdAndUpdate(id, { ...req.body.listing });

    if (req.body.listing.location) {
        const coords = await getCoordinates(`${req.body.listing.location}, ${req.body.listing.country}`);
        listing.geometry = { type: "Point", coordinates: coords };
        await listing.save();
    }

    if (typeof req.file !== "undefined") {
        let url = req.file.path;
        let filename = req.file.filename;
        listing.image = { url, filename };
        await listing.save();
    }

    req.flash("success", "Listing Updated!");
    res.redirect(`/listings/${id}`);
};

// Delete Listing
module.exports.destroyListing = async (req, res) => {
    let { id } = req.params;
    await Listing.findByIdAndDelete(id);
    req.flash("success", "Listing Deleted!");
    res.redirect("/listings");
};
