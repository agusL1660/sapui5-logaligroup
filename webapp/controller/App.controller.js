
sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "logaligroup/sapui5/model/Models"
], 
/**
 * @param {typeof sap.ui.core.mvc.Controller} Controller 
 * @param {typeof logaligroup.sapui5.model.Models} Models 
 */
function (Controller, Models) {
    "use strict";

    return Controller.extend("logaligroup.sapui5.controller.App", {
        
        onInit: function () {
            // Seteamos el modelo al inicializar la vista
            this.getView().setModel(Models.createRecipient());
            this.getView().addStyleClass(this.getOwnerComponent().getContentDensityClass());
        },

        
    });
});