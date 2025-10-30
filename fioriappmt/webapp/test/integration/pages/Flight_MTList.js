sap.ui.define(['sap/fe/test/ListReport'], function(ListReport) {
    'use strict';

    var CustomPageDefinitions = {
        actions: {},
        assertions: {}
    };

    return new ListReport(
        {
            appId: 'fioriappmt',
            componentId: 'Flight_MTList',
            contextPath: '/Flight_MT'
        },
        CustomPageDefinitions
    );
});