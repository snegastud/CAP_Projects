sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"project6/test/integration/pages/PrioritiesList",
	"project6/test/integration/pages/PrioritiesObjectPage"
], function (JourneyRunner, PrioritiesList, PrioritiesObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('project6') + '/test/flp.html#app-preview',
        pages: {
			onThePrioritiesList: PrioritiesList,
			onThePrioritiesObjectPage: PrioritiesObjectPage
        },
        async: true
    });

    return runner;
});

