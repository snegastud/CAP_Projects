sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"project4/test/integration/pages/TicketMessagesList",
	"project4/test/integration/pages/TicketMessagesObjectPage"
], function (JourneyRunner, TicketMessagesList, TicketMessagesObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('project4') + '/test/flp.html#app-preview',
        pages: {
			onTheTicketMessagesList: TicketMessagesList,
			onTheTicketMessagesObjectPage: TicketMessagesObjectPage
        },
        async: true
    });

    return runner;
});

