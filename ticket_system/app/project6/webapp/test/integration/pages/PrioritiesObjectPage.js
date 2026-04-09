sap.ui.define(['sap/fe/test/ObjectPage'], function(ObjectPage) {
    'use strict';

    var CustomPageDefinitions = {
        actions: {},
        assertions: {}
    };

    return new ObjectPage(
        {
            appId: 'project6',
            componentId: 'PrioritiesObjectPage',
            contextPath: '/Priorities'
        },
        CustomPageDefinitions
    );
});