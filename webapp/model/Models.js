// @ts-nocheck
sap.ui.define([
    "sap/ui/model/json/JSONModel",
    "sap/ui/Device" 
], 
/**
 * @param {typeof sap.ui.model.json.JSONModel} JSONModel 
 * @param {typeof sap.ui.Device} Device
 */
function (JSONModel, Device) {
    "use strict";

    return {

        createRecipient: function () {
            var oData = {
                recipient: {
                    name: "World"
                }
            };

            return new JSONModel(oData);
        },
        createDeviceModel: function () {
            var oDeviceModel = new JSONModel(Device);
            oDeviceModel.setDefaultBindingMode("OneWay");
            return oDeviceModel;
        }

    }
});