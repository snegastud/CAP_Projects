sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"project3/test/integration/pages/ClientAddressesList",
	"project3/test/integration/pages/ClientAddressesObjectPage"
], function (JourneyRunner, ClientAddressesList, ClientAddressesObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('project3') + '/test/flp.html#app-preview',
        pages: {
			onTheClientAddressesList: ClientAddressesList,
			onTheClientAddressesObjectPage: ClientAddressesObjectPage
        },
        async: true
    });

    return runner;
});

