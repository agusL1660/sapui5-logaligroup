sap.ui.define([
    "logaligroup/sapui5/model/InvoicesFormatter",
    "sap/ui/model/resource/ResourceModel"
], 
/**
 * 
 * @param {typeof sap.ui.model.resource.ResourceModel} ResourceModel 
 * 
 */
    function (InvoicesFormatter, ResourceModel) {
    "use strict";
    QUnit.module("Invoices Status", {
        beforeEach: function () {
            this._oResourceModel = new ResourceModel({
                bundleUrl: sap.ui.require.toUrl("logaligroup/sapui5") + "/i18n/i18n.properties"
            });
        },
        afterEach: function () {
            this._oResourceModel.destroy();
        }
    });
    
        QUnit.test("Should return the Invoices Status", function (assert) {
            let oModel = this.stub(); //permite simular el modelo (SINON)
           // Configuramos el stub: cuando se llame con el argumento "i18n", 
            // debe devolver el modelo de recursos (this._oResourceModel).


        oModel.withArgs("i18n").returns(this._oResourceModel);

        let oViewStub = {
            getModel: oModel
        };

        let oControllerStub = {
            getView: this.stub().returns(oViewStub)
        };

        // Vinculamos la función. Importante: InvoicesFormatter ya no será undefined
        // porque lo hemos pasado como parámetro en el sap.ui.define
        let fnIsolatedFormatter = InvoicesFormatter.invoicesStatus.bind(oControllerStub);

        // --- ACT & ASSERT ---
        // Usamos los valores exactos de tu lógica
        assert.strictEqual(fnIsolatedFormatter("A"), "New", "The invoice status for A is correct");
        assert.strictEqual(fnIsolatedFormatter("B"), "In Progress", "The invoice status for B is correct");
        assert.strictEqual(fnIsolatedFormatter("C"), "Done", "The invoice status for C is correct");
  

    });
});

