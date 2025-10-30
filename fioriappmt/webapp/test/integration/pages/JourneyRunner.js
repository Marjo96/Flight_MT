sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"fioriappmt/test/integration/pages/Flight_MTList",
	"fioriappmt/test/integration/pages/Flight_MTObjectPage",
	"fioriappmt/test/integration/pages/DetailsMTObjectPage"
], function (JourneyRunner, Flight_MTList, Flight_MTObjectPage, DetailsMTObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('fioriappmt') + '/test/flp.html#app-preview',
        pages: {
			onTheFlight_MTList: Flight_MTList,
			onTheFlight_MTObjectPage: Flight_MTObjectPage,
			onTheDetailsMTObjectPage: DetailsMTObjectPage
        },
        async: true
    });

    return runner;
});

