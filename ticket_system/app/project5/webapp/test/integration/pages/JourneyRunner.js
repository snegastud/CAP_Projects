sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"project5/test/integration/pages/TicketStatusesList",
	"project5/test/integration/pages/TicketStatusesObjectPage"
], function (JourneyRunner, TicketStatusesList, TicketStatusesObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('project5') + '/test/flp.html#app-preview',
        pages: {
			onTheTicketStatusesList: TicketStatusesList,
			onTheTicketStatusesObjectPage: TicketStatusesObjectPage
        },
        async: true
    });

    return runner;
});

