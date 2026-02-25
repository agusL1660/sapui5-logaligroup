// @ts-nocheck
sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast",
    "sap/ui/core/Fragment"
], 
/**
 * @param {typeof sap.ui.core.mvc.Controller} Controller 
 * @param {typeof sap.m.MessageToast} MessageToast 
 * @param {typeof logaligroup.sapui5.model.Models} Models 
 * @param {typeof sap.ui.core.Fragment} Fragment
 */

function (Controller, MessageToast, Fragment) {
    "use strict";
    return Controller.extend("logaligroup.sapui5.controller.HelloPanel", {
        onInit: function () {


        },
        onShowHello: function () {
            var oBundle = this.getView().getModel("i18n").getResourceBundle();
            var sRecipient = this.getView().getModel().getProperty("/recipient/name");
            var sMsg = oBundle.getText("helloMsg", [sRecipient]);

            // 4. Mostrar el mensaje
            MessageToast.show(sMsg);
        },
        dialog: function () {
            //Obtenemos la vista
            const oView = this.getView();

            if(!this.byId("_IDGenDialog")){ //Pregunta si el dialogo ya existe
                Fragment.load({
                    id: oView.getId(),
                    name: "logaligroup.sapui5.view.Dialog",
                    controller: this
                }).then(function (oDialog) { //si no existe lo crea
                    oView.addDependent(oDialog);
                    oDialog.open();
                });
            } else {
                oView.byId("_IDGenDialog").open(); // si existe lo abre
            }

        },
        onCloseDialog: function () {
            const oDialog = this.byId("_IDGenDialog");
    
            if (oDialog) {
                oDialog.close();
            }
        }

    });
});