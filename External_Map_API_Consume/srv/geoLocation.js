/*const cds = require('@sap/cds');
const axios = require('axios');
require('dotenv').config();

module.exports = cds.service.impl(function () {

    this.on('READ', 'Location', async (req) => {

        req._.res.setHeader("Cache-Control", "no-store");

        let input;

        
        if (req.query.SELECT.search) {
            input = req.query.SELECT.search;
        }

    
        else if (req.query.SELECT.where) {
            const where = req.query.SELECT.where;

            for (let i = 0; i < where.length; i++) {
                if (where[i].ref && where[i].ref[0] === 'input') {
                    input = where[i + 2].val;
                    break;
                }
            }
        }

        console.log("INPUT:", input);

        if (!input) return [];

        try {
            const apiKey = process.env.API_KEY;

            const isPincode = /^[0-9]{6}$/.test(input);

            let url;

            if (isPincode) {
                url = `https://api.opencagedata.com/geocode/v1/json?q=${input}&countrycode=in&postalcode=${input}&key=${apiKey}`;
            } else {
                url = `https://api.opencagedata.com/geocode/v1/json?q=${input}&countrycode=in&key=${apiKey}`;
            }

            console.log("Calling API:", url);

            const response = await axios.get(url);

            const result = response.data.results?.[0];
            if (!result) return [];

            const comp = result.components || {};

            return [{
                ID: cds.utils.uuid(),
                input: input,
                latitude: result.geometry?.lat?.toString(),
                longitude: result.geometry?.lng?.toString(),
                address: result.formatted,
                city: comp.city || comp.town || comp.village || comp.county || comp._normalized_city,
                state: comp.state,
                country: comp.country,
                pincode: comp.postcode
            }];

        } catch (error) {
            console.error("API ERROR:", error.message);
            return [];
        }
    });

});*/