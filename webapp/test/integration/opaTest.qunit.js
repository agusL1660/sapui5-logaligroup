QUnit.config.autostart = false;

sap.ui.getCore().attachInit(function () {
    sap.ui.require([
        "sap/ui/test/opaQunit",
        "logaligroup/sapui5/test/integration/NavigationJourney"
    ], function () {
        QUnit.start();
    });
});