sap.ui.define(['sap/fe/test/ListReport'], function(ListReport) {
    'use strict';

    var CustomPageDefinitions = {
        actions: {},
        assertions: {}
    };

    return new ListReport(
        {
            appId: 'zsorv1',
            componentId: 'ZP_CUSSO_REQList',
            contextPath: '/ZP_CUSSO_REQ'
        },
        CustomPageDefinitions
    );
});