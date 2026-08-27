sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"zxlwbtmpl/test/integration/pages/TemplateList.gen",
	"zxlwbtmpl/test/integration/pages/TemplateObjectPage.gen"
], function (JourneyRunner, TemplateListGenerated, TemplateObjectPageGenerated) {
    'use strict';

    const runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('zxlwbtmpl') + '/test/flp.html#app-preview',
        pages: {
			onTheTemplateListGenerated: TemplateListGenerated,
			onTheTemplateObjectPageGenerated: TemplateObjectPageGenerated
        },
        async: true
    });

    return runner;
});

