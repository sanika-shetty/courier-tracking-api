const Shipment = require("../models/Shipment");
const { v4: uuidv4 } = require("uuid");

const statusFlow = [
    "created",
    "picked-up",
    "in-transit",
    "out-for-delivery",
    "delivered"
];

// CREATE Shipment
exports.createShipment = async (req, res) => {
    try {
        const shipment = new Shipment({
            trackingId: uuidv4(),
            sender: req.body.sender,
            receiver: req.body.receiver,
            history: [{ status: "created" }]
        });

        await shipment.save();
        res.json(shipment);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// UPDATE Status
exports.updateStatus = async (req, res) => {
    try {
        const shipment = await Shipment.findOne({ trackingId: req.params.id });

        if (!shipment) return res.status(404).json({ msg: "Not found" });

        const currentIndex = statusFlow.indexOf(shipment.status);
        const newIndex = statusFlow.indexOf(req.body.status);

        if (newIndex !== currentIndex + 1) {
            return res.status(400).json({ msg: "Invalid status transition" });
        }

        shipment.status = req.body.status;
        shipment.history.push({ status: req.body.status });

        await shipment.save();
        res.json(shipment);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// GET ALL
exports.getAll = async (req, res) => {
    const shipments = await Shipment.find();
    res.json(shipments);
};

// GET BY ID (Tracking)
exports.getByTrackingId = async (req, res) => {
    const shipment = await Shipment.findOne({ trackingId: req.params.id });

    if (!shipment) return res.status(404).json({ msg: "Not found" });

    res.json(shipment);
};

// UPDATE DETAILS
exports.updateShipment = async (req, res) => {
    const shipment = await Shipment.findOneAndUpdate(
        { trackingId: req.params.id },
        req.body,
        { new: true }
    );

    res.json(shipment);
};

// DELETE
exports.deleteShipment = async (req, res) => {
    await Shipment.findOneAndDelete({ trackingId: req.params.id });
    res.json({ msg: "Deleted successfully" });
};