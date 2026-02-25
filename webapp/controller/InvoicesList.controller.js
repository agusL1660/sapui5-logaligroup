// @ts-nocheck
sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "../model/InvoicesFormatter",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator"

], /**
 * @param {typeof sap.ui.core.mvc.Controller} Controller 
 * @param {typeof sap.ui.model.json.JSONModel} JSONModel
 * @param {typeof logaligroup.sapui5.model.InvoicesFormatter} InvoicesFormatter
 * @param {typeof sap.ui.model.Filter} Filter
 * @param {typeof sap.ui.model.FilterOperator} FilterOperator
 */
function (Controller, JSONModel, InvoicesFormatter, Filter, FilterOperator) { 
    "use strict";
    return Controller.extend("logaligroup.sapui5.controller.InvoicesList", {
        formatter: InvoicesFormatter,
        onInit: function () {
            //seteamos el modelo al iniciar la vista
            const oModel = new JSONModel({
                usd: "USD",
                eur: "EUR"
            })
                
            this.getView().setModel(oModel, "currency");
        },
        
        onFilterInvoices: function (oEvent) {
            //obtenemos el valor del filtro
            const aFilters = [];
            const sQuery = oEvent.getParameter("query");
            //creamos un nuevo filtro
            if (sQuery) {
                aFilters.push(new Filter("ProductName", FilterOperator.Contains, sQuery));
            }
            //obtenemos la referencia a la lista
            const oList = this.byId("invoicesList");
            //aplicamos el filtro a la lista
            oList.getBinding("items").filter(aFilters);
        },
        navigateToDetails: function (oEvent) {
            //obtenemos el contexto del elemento seleccionado
            const oRouter = sap.ui.core.UIComponent.getRouterFor(this);
            const oItem = oEvent.getSource();
            oRouter.navTo("Details",
                {
                    invoicePath: window.encodeURIComponent(oItem.getBindingContext("invoices").getPath().substring(1))
                }
            ); //Mismo nombre que en el manifest.json    
        }

    });
});