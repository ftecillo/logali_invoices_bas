sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast",
    "logali/sapui5/controller/dlgController"
],
    /**
     * @param {typeof sap.ui.core.mvc.Controller} Controller
     * @param {typeof sap.m.MessageToast}   MessageToast
     * @param {typeof logali.sapui5.controller.dlgController}   dlgController
     */

    (Controller, MessageToast, dlgController) => {
        "use strict";

        return Controller.extend("logali.sapui5.controller.HelloPanel", {
            onInit() {
                this._dlgController = new dlgController(this.getView());
            },
            
            onClic: function () {
                var oBundle = this.getView().getModel("i18n").getResourceBundle();
                var sRecipient = this.getView().getModel("app").getProperty("/recipient/name");
                var sMsg = oBundle.getText("msg", [sRecipient]);

                MessageToast.show(sMsg);
            },

            onOpenDialog: function () {
                this._dlgController.open();
            },

        });
    });