const cds = require('@sap/cds');
const axios = require('axios');

const delay = ms => new Promise(resolve => setTimeout(resolve, ms));
const cache = {}; 

function normalize(str) {
    return str ? str.normalize("NFD").replace(/[\u0300-\u036f]/g, "") : "";
}

module.exports = cds.service.impl(function () {

    this.on('search', async req => {
        const rawInput = req.data.input?.trim();
        if (!rawInput) return [];

        const input = rawInput.replace(/([a-z])([A-Z])/g, '$1 $2').trim();
        console.log("INPUT:", input);

        // Return cached result if available
        if (cache[input]) {
            console.log("Cache hit for:", input);
            return cache[input];
        }

        try {
          
            if (/^\d{6}$/.test(input)) {
                const res = await axios.get(`https://api.postalpincode.in/pincode/${input}`);
                const postOffice = res.data?.[0]?.PostOffice;
                if (!postOffice || postOffice.length === 0) {
                    const result = [{ type: "error", name: input, message: "Pincode not found" }];
                    cache[input] = result;
                    return result;
                }

                const data = postOffice[0];

            
                const queries = [];
                if (data.Name && data.District && data.State) queries.push(`${data.Name}, ${data.District}, ${data.State}, India`);
                if (data.District && data.State) queries.push(`${data.District}, ${data.State}, India`);
                if (data.State) queries.push(`${data.State}, India`);

                let geo;
                for (let q of queries) {
                    await delay(1200); 
                    const geoRes = await axios.get('https://nominatim.openstreetmap.org/search', {
                        params: { q: normalize(q), format: 'json', limit: 1 },
                        headers: { "User-Agent": "MyApp/1.0" }
                    });
                    if (geoRes.data?.length > 0) {
                        geo = geoRes.data[0];
                        break;
                    }
                }

                const result = [{
                    type: "pincode",
                    name: data.Name,
                    latitude: geo?.lat || "",
                    longitude: geo?.lon || "",
                    address: geo?.display_name || "",
                    state: data.State,
                    country: "India",
                    pincode: input
                }];
                cache[input] = result;
                return result;
            }

      
            if (input.toLowerCase() === 'india') {
                // Get India coordinates
                await delay(1200);
                const geoRes = await axios.get('https://nominatim.openstreetmap.org/search', {
                    params: { q: normalize('India'), format: 'json', limit: 1 },
                    headers: { "User-Agent": "MyApp/1.0" }
                });
                const indiaGeo = geoRes.data?.[0];

                // Get all states dynamically
                const statesRes = await axios.post('https://countriesnow.space/api/v0.1/countries/states', { country: "India" });
                const states = statesRes.data?.data?.states || [];

                const results = [];
                for (let stateObj of states) {
                    const stateName = stateObj.name;
                    await delay(1200);
                    const geoResState = await axios.get('https://nominatim.openstreetmap.org/search', {
                        params: { q: normalize(`${stateName}, India`), format: 'json', limit: 1 },
                        headers: { "User-Agent": "MyApp/1.0" }
                    });
                    const geo = geoResState.data?.[0];
                    results.push({
                        type: "state",
                        name: stateName,
                        latitude: geo?.lat || "",
                        longitude: geo?.lon || "",
                        address: geo?.display_name || "",
                        state: stateName,
                        country: "India",
                        pincode: "",
                        stateLatitude: geo?.lat || "",
                        stateLongitude: geo?.lon || ""
                    });
                }

                cache[input] = results;
                return results;
            }

      
            const stateRes = await axios.post('https://countriesnow.space/api/v0.1/countries/state/cities', {
                country: "India",
                state: input
            });

            if (stateRes.data?.data?.length) {
                await delay(1200);
                const geoResState = await axios.get('https://nominatim.openstreetmap.org/search', {
                    params: { q: normalize(`${input}, India`), format: 'json', limit: 1 },
                    headers: { "User-Agent": "MyApp/1.0" }
                });
                const geoState = geoResState.data?.[0];

                const results = stateRes.data.data.map(city => ({
                    type: "city",
                    name: city,
                    latitude: "",
                    longitude: "",
                    address: "",
                    state: input,
                    country: "India",
                    pincode: "",
                    stateLatitude: geoState?.lat || "",
                    stateLongitude: geoState?.lon || ""
                }));
                cache[input] = results;
                return results;
            }

         
            await delay(1200);
            const geoResCity = await axios.get('https://nominatim.openstreetmap.org/search', {
                params: { q: normalize(`${input}, India`), format: 'json', limit: 1 },
                headers: { "User-Agent": "MyApp/1.0" }
            });

            const geoCity = geoResCity.data?.[0];
            if (!geoCity) {
                const result = [{ type: "error", name: input, message: "Location not found" }];
                cache[input] = result;
                return result;
            }

            const result = [{
                type: "location",
                name: input,
                latitude: geoCity.lat || "",
                longitude: geoCity.lon || "",
                address: geoCity.display_name || "",
                state: geoCity.address?.state || "",
                country: geoCity.address?.country || "India",
                pincode: geoCity.address?.postcode || ""
            }];

            cache[input] = result;
            return result;

        } catch (err) {
            console.error("ERROR:", err.message);
            const result = [{ type: "error", name: input, message: "Failed to fetch location" }];
            cache[input] = result;
            return result;
        }
    });

});