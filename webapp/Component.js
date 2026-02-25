sap.ui.define([
    "sap/ui/core/UIComponent",
    "sap/ui/model/resource/ResourceModel",
    "logaligroup/sapui5/model/models",
    "sap/ui/Device",
    "sap/ui/model/odata/v2/ODataModel"
], 
    /**        
        @param {typeof sap.ui.core.UIComponent} UIComponent
        @param {typeof sap.ui.model.resource.ResourceModel} ResourceModel
        @param {typeof logaligroup.sapui5.model.models} models
        @param {typeof sap.ui.Device} Device
        
    */
    function(UIComponent, ResourceModel, models, Device, ODataModel) {

    return UIComponent.extend("logaligroup.sapui5.Component", {
        metadata: {
            manifest: "json"
        },
        init: function() {
            // call the base component's init function
            UIComponent.prototype.init.apply(this, arguments);
            // create app models
            this.setModel(models.createRecipient(), "recipient");
            this.setModel(models.createDeviceModel(), "device");

            

            // initialize router after models are set
            this.getRouter().initialize();
        },

        getContentDensityClass: function() {
            if (Device.support.touch) {
                this._sContentDensityClass = "sapUiSizeCozy";
            } else {
                this._sContentDensityClass = "sapUiSizeCompact";
            }
            return this._sContentDensityClass;
        }
        
    });
});