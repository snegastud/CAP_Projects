sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"project/test/integration/pages/TicketsList",
	"project/test/integration/pages/TicketsObjectPage"
], function (JourneyRunner, TicketsList, TicketsObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('project') + '/test/flp.html#app-preview',
        pages: {
			onTheTicketsList: TicketsList,
			onTheTicketsObjectPage: TicketsObjectPage
        },
        async: true
    });

    return runner;
});

