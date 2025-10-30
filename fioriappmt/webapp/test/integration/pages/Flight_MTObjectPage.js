sap.ui.define(['sap/fe/test/ObjectPage'], function(ObjectPage) {
    'use strict';

    var CustomPageDefinitions = {
        actions: {},
        assertions: {}
    };

    return new ObjectPage(
        {
            appId: 'fioriappmt',
            componentId: 'Flight_MTObjectPage',
            contextPath: '/Flight_MT'
        },
        CustomPageDefinitions
    );
});