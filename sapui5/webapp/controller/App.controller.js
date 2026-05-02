sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "logali/sapui5/controller/dlgController"


], (Controller, dlgController) => {
    "use strict";

    return Controller.extend("logali.sapui5.controller.App", {
        onInit() {
            this._dlgController = new dlgController(this.getView());
        },
        
        onOpenDialogHeader: function () {
            this._dlgController.open();
        },

    });
});