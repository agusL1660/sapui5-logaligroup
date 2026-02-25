sap.ui.define([
    "sap/ui/test/Opa5",
    "sap/ui/test/actions/Press" //para simular que se haga click en un botón
], function (Opa5, Press) {


    Opa5.createPageObjects({
        onTheAppPage: {


            actions: {
                iSayHelloButton: function () {
                    return this.waitFor({
                        id: "_IDGenButton", //id del botón que queremos pulsar
                        viewName: "logaligroup.sapui5.view.HelloPanel", //nombre de la vista donde se encuentra el botón
                        actions: new Press(), //simulamos click en el botón
                        errorMessage: "No se encontró el botón 'Say Hello'" 
                    });
                }
            },
            assertions: {
                iSeeDialogWithHelloMessage: function () {
                    return this.waitFor({
                        controlType: "sap.m.Dialog", //verificamos que se muestre un diálogo
                        success: function () {
                            Opa5.assert.ok(true, "Se mostró el diálogo con el mensaje 'Hello, OPA5!'");
                        },
                        errorMessage: "No se mostró el diálogo "
                    });
                }
            }
        }
    });
});
