sap.ui.define(['sap/fe/test/ObjectPage'], function(ObjectPage) {
    'use strict';

    var CustomPageDefinitions = {
        actions: {},
        assertions: {}
    };

    return new ObjectPage(
        {
            appId: 'fioriappmt',
            componentId: 'DetailsMTObjectPage',
            contextPath: '/Flight_MT/_DetailsMT'
        },
        CustomPageDefinitions
    );
});