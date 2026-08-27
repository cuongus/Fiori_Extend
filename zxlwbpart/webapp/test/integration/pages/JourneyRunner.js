sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"zxlwbpart/test/integration/pages/PartList.gen",
	"zxlwbpart/test/integration/pages/PartObjectPage.gen"
], function (JourneyRunner, PartListGenerated, PartObjectPageGenerated) {
    'use strict';

    const runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('zxlwbpart') + '/test/flp.html#app-preview',
        pages: {
			onThePartListGenerated: PartListGenerated,
			onThePartObjectPageGenerated: PartObjectPageGenerated
        },
        async: true
    });

    return runner;
});

