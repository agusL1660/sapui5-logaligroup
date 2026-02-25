sap.ui.define([
    "../localService/mockserver",
    "sap/m/messagebox"
], 
/**
 *
 * @param {typeof sap.m.MessageBox} MessageBox 
 * 
 */
function (mockserver, MessageBox) {
    "use strict";

    var aMockServers = [];
    aMockServers.push(mockserver.init());
    Promise.all(aMockServers).catch(function (oError) {
        MessageBox.error("Error while starting the mock server: " + oError.message);
    }).finally(function () {
        sap.ui.require(["sap/ui/core/ComponentSupport"]);
    });

}
);
   
