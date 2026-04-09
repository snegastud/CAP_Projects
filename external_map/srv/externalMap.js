require('dotenv').config();
const cds = require('@sap/cds')
const { executeHttpRequest } = require('@sap-cloud-sdk/http-client')
 
module.exports = cds.service.impl(function () {
 
    this.on('getDistrictDetails', async (req) => {
        const { state } = req.data

        if (!state) {
            return req.error(400, 'statename required')
        }

        try {

            const response = await executeHttpRequest(
                { destinationName: 'GEO_NAMES_API' },
                {
                    method: 'GET',
                    url: `/searchJSON?q=${state}&maxRows=1&featureCode=ADM1&username=geoapiss`
                }
            )

            const data = response.data
            console.log(data);

            if (!data) {
                return req.error(404, 'State not found')
            }

            const geonamedetails = data.geonames
            const geonameid = geonamedetails[0].geonameId

            const districtresponse = await executeHttpRequest(
                { destinationName: 'GEO_NAMES_API' },
                {
                    method: 'GET',
                    url: `/childrenJSON?geonameId=${geonameid}&username=geoapiss`
                }
            )

            console.log(districtresponse);

            const datas = districtresponse.data.geonames

            if (!datas) {
                return req.error(404, 'invalid data')
            }

            return datas.map(loc => ({
                cityName: loc.name,
                lat: loc.lat,
                long: loc.lng
            }))

        } catch (error) {
            console.error(error.response?.data || error.message)
            return req.error(500, 'Error fetching state details')
        }

    })
 
    this.on('getStates', async (req) => {

        const { countryCode } = req.data

        if (!countryCode) {
            return req.error(400, 'countryCode required')
        }

        try {

            const response = await executeHttpRequest(
                { destinationName: 'CSC_API' },
                {
                    method: 'GET',
                    url: `/v1/countries/${countryCode}/states`,
        
                }
            )

            const data = response.data

            if (!data) {
                return req.error(404, 'State not found')
            }

            return data.map(loc => ({
                cityName: loc.name,
                lat: loc.latitude,
                long: loc.longitude
            }))

        } catch (error) {
            console.error(error.response?.data || error.message)
            return req.error(500, 'Error fetching state details')
        }
    })
 
    this.on('getLocationDetails', async (req) => {
        const { userinput } = req.data

        if (!userinput) {
            return req.error(400, 'userinput is required')
        }

        try {
            const url = `/search?q=${userinput}&format=json&addressdetails=1&limit=50`

            const response = await executeHttpRequest(
                { destinationName: 'OSM_API' },
                {
                    method: 'GET',
                    url: url,
                    headers: {
                        'User-Agent': 'SAP-CAP-Location-Service'
                    }
                }
            )

            if (!response.data || response.data.length === 0) {
                return req.error(404, 'Location not found')
            }

            const results = response.data.map(loc => ({
                cityName: loc.display_name,
                lat: loc.lat,
                long: loc.lon
            }))

            return results

        } catch (error) {
            req.error(500, 'Error fetching location details')
        }
    })
 
})