import {
  getAllListings,
  getListingById,
  addListing,
  updateListing,
  removeListing
} from "../../models/Listing.js";

export async function handleGetAll(req, res) {
  try {
    const listings = await getAllListings();
    res.json(listings);
  } catch (error) {
    res.status(500).json({
      error: "Failed to fetch listings"
    });
  }
}

export async function handleGetOne(req, res) {
  try {
    const { id } = req.params;
    const listing = await getListingById(id);

    if (!listing) {
      return res.status(404).json({
        error: "Listing not found"
      });
    }

    res.json(listing);
  } catch (error) {
    res.status(500).json({
      error: "Failed to fetch listing"
    });
  }
}

export async function handleCreate(req, res) {
  try {
    const { title, pricePerNight } = req.body;

    if (!title || typeof pricePerNight !== "number") {
      return res.status(400).json({
        error: "Title and pricePerNight are required"
      });
    }

    const newListing = await addListing({
      title,
      pricePerNight
    });

    res.status(201).json(newListing);
  } catch (error) {
    res.status(500).json({
      error: "Failed to create listing"
    });
  }
}

export async function handleUpdate(req, res) {
  try {
    const { id } = req.params;
    const updatedListing = await updateListing(id, req.body);

    if (!updatedListing) {
      return res.status(404).json({
        error: "Listing not found"
      });
    }

    res.json(updatedListing);
  } catch (error) {
    res.status(500).json({
      error: "Failed to update listing"
    });
  }
}

export async function handleDelete(req, res) {
  try {
    const { id } = req.params;
    const deletedListing = await removeListing(id);

    if (!deletedListing) {
      return res.status(404).json({
        error: "Listing not found"
      });
    }

    res.status(204).end();
  } catch (error) {
    res.status(500).json({
      error: "Failed to delete listing"
    });
  }
}