sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"zsorv1/test/integration/pages/ZP_CUSSO_REQList",
	"zsorv1/test/integration/pages/ZP_CUSSO_REQObjectPage",
	"zsorv1/test/integration/pages/ZP_CUSSOITEM_REQObjectPage"
], function (JourneyRunner, ZP_CUSSO_REQList, ZP_CUSSO_REQObjectPage, ZP_CUSSOITEM_REQObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('zsorv1') + '/test/flp.html#app-preview',
        pages: {
			onTheZP_CUSSO_REQList: ZP_CUSSO_REQList,
			onTheZP_CUSSO_REQObjectPage: ZP_CUSSO_REQObjectPage,
			onTheZP_CUSSOITEM_REQObjectPage: ZP_CUSSOITEM_REQObjectPage
        },
        async: true
    });

    return runner;
});

