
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

    return Controller.extend("logaligroup.sapui5.controller.Details", {
        
        

        onInit: function () {
            const oRouter = sap.ui.core.UIComponent.getRouterFor(this);
            oRouter.getRoute("Details").attachPatternMatched(this._onRouteMatched, this);
        },
        _onRouteMatched: function (oEvent) {
            //Se vincula el elemento de la ruta con el modelo para mostrar los detalles
             var sPath = window.decodeURIComponent(oEvent.getParameter("arguments").invoicePath);

            this.getView().bindElement({
                path: "/" + sPath, 
                model: "invoices"
            });
        },
        onNavBack: function () {
            const oRouter = sap.ui.core.UIComponent.getRouterFor(this);
            oRouter.navTo("RouteApp", {}, true); //Mismo nombre que en el manifest.json, true para reemplazar la historia de navegación
        }
        
    });
});