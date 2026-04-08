sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast"
], (Controller, MessageToast) => {
    "use strict";

    return Controller.extend("logali.sapui5.controller.View1", {
        onInit() {
        },
        onClic: function () {
            var oBundle = this.getView().getModel("i18n").getResourceBundle();
            var sRecipient = this.getView().getModel("app").getProperty("/recipient/name");
            var sMsg = oBundle.getText("msg", [sRecipient]);    

            MessageToast.show(sMsg);
        }
    });
});