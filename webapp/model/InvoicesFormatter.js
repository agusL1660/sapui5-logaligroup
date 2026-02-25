// @ts-nocheck
sap.ui.define([
    "sap/ui/model/json/JSONModel"
], 
/**
 * @param {typeof sap.ui.model.json.JSONModel} JSONModel 
 *
 */
function (JSONModel) {
    "use strict";
    return {

        invoicesStatus: function (value) {

            const i18n = this.getView().getModel("i18n").getResourceBundle();
            if (value === "A") {
                return i18n.getText("invoiceStatusA");
            } else {
                if (value === "B") {
                    return i18n.getText("invoiceStatusB");
                } else {
                    return i18n.getText("invoiceStatusC");
                }
            }
        }
    };

});