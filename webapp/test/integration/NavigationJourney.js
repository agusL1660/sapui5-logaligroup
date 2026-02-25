sap.ui.define([
    "sap/ui/test/opaQunit",
    "./pages/HelloPanel",
    "logaligroup/sapui5/localServices/mockServer" //llamo al mismo html que uso en el unit
], 

/**
 * @param {typeof sap.ui.test.opaQunit} opaQunit
 * 
 */
function (opaQunit, HelloPanel, mockServer) {
    "use strict";

    QUnit.module("Navigation Journey");
    opaQunit("Should see the HelloPanel and show the dialog when pressing the button", function (Given, When, Then) {
        
        mockServer.init(); //Inicializa el mock server para simular

        //Given
        Given.iStartMyUIComponent({
            componentConfig: {
                name: "logaligroup.sapui5"
            }
        });
        //When
        //Llama a la función que simula el click en el botón "Say Hello" en pages/HelloPanel.js
        When.onTheAppPage.iSayHelloButton();
        //Then
        //Llama a la función que verifica que se muestre el diálogo con el mensaje "Hello, OPA5!" en pages/HelloPanel.js
        Then.onTheAppPage.iSeeDialogWithHelloMessage();

        //Detenemos la aplicación después de la prueba
        Then.iTeardownMyUIComponent();
    }
    );
});
        