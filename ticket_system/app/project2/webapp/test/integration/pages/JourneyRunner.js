sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"project2/test/integration/pages/ClientsList",
	"project2/test/integration/pages/ClientsObjectPage"
], function (JourneyRunner, ClientsList, ClientsObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('project2') + '/test/flp.html#app-preview',
        pages: {
			onTheClientsList: ClientsList,
			onTheClientsObjectPage: ClientsObjectPage
        },
        async: true
    });

    return runner;
});

