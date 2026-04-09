/*const cds = require('@sap/cds');

module.exports = cds.service.impl(function () {

    const { Orders } = this.entities;

    // Before Create Order
    this.before('CREATE', 'Orders', (req) => {

        console.log("Creating Order...");

        if (req.data.ID===Orders.ID) {
            req.error(400, "Order ID is Already exists");
        }

    });

});*/
const cds = require('@sap/cds');

module.exports = cds.service.impl(async function () {

    const { Orders } = this.entities;

    this.before('CREATE', Orders, async (req) => {

        console.log("Before CREATE triggered");

        // Check if ID is provided
        if (!req.data.ID) {
            req.error(400, "Order ID is required");
        }

        // Check if ID already exists
        const existingOrder = await SELECT.one
            .from(Orders)
            .where({ ID: req.data.ID });

        if (existingOrder) {
            req.error(400, "Order ID already exists");
        }

    });

});


