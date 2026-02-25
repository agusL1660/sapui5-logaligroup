QUnit.config.autostart = false; 
sap.ui.getCore().attachInit(function () {

    "use strict";
    sap.ui.require([
        "logaligroup/sapui5/test/unit/AllTests" //todos los test juntos en un solo archivo
    ], function () {
        QUnit.start();
    });
}
);