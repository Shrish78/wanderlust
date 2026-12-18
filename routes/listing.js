const express = require("express");
const router = express.Router();
const wrapSync = require("../public/utils/Wrapsync.js");
const ExpressError = require("../public/utils/Expresserror.js");
const { listingSchema } = require("../schema.js");
const { isLoggedIn, isOwner } = require("../middleware.js");
const listingController = require("../controllers/listing.js");
const multer = require("multer");
const { storage } = require("../cloud/cloudConfig.js");
const upload = multer({ storage });

// ================= JOI VALIDATION MIDDLEWARE =================
const validateListing = (req, res, next) => {
    let { error } = listingSchema.validate(req.body);
    if (error) {
        let errMsg = error.details.map((el) => el.message).join(",");
        throw new ExpressError(400, errMsg);
    }
    next();
};

// Index & Create Routes
router
    .route("/")
    .get(wrapSync(listingController.index))
    .post(
        isLoggedIn,
        upload.single("listing"),
        validateListing,
        wrapSync(listingController.createListing)
    );
console.log("DEBUG CHECK:", { isLoggedIn: typeof isLoggedIn, renderNewForm: typeof listingController.renderNewForm });

// New Route (Protected)
router.get("/new", isLoggedIn, listingController.renderNewForm);

// Show, Update & Delete Routes
router
    .route("/:id")
    .get(wrapSync(listingController.showListing))
    .put(
        isLoggedIn,
        isOwner,
        upload.single("listing"),
        validateListing,
        wrapSync(listingController.updateListing)
    )
    .delete(isLoggedIn, isOwner, wrapSync(listingController.destroyListing));

// Edit Route (Protected)
router.get("/:id/edit", isLoggedIn, isOwner, wrapSync(listingController.renderEditForm));

module.exports = router;
