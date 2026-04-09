sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"gl/project/test/integration/pages/LocationList",
	"gl/project/test/integration/pages/LocationObjectPage"
], function (JourneyRunner, LocationList, LocationObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('gl/project') + '/test/flp.html#app-preview',
        pages: {
			onTheLocationList: LocationList,
			onTheLocationObjectPage: LocationObjectPage
        },
        async: true
    });

    return runner;
});

