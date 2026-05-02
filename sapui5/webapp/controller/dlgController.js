sap.ui.define([
    "sap/ui/base/ManagedObject",
    "sap/ui/core/Fragment"
],
    /**
     * @param {typeof sap.ui.base.ManagedObject} ManagedObject
     * @param {typeof sap.ui.core.Fragment}   Fragment
     */
    function (ManagedObject, Fragment) {

        "use strict";
        return ManagedObject.extend("logali.sapui5.controller.dlgController", {
            constructor: function (oView) {
                this._oView = oView;
            },

            exit: function () {
                delete this._oView;
            },
 
            open: function () {
                const oView = this._oView;   // ← usar la guardada

                //create dialog lazily
                if (!this._pDialog) {

                    const oFragmentController = {
                        onCloseDialog: function () {
                            oView.byId("dlg1").close();
                        }
                    };

                    // load asynchronous XML fragment
                    this._pDialog = Fragment.load({
                        id: oView.getId(),
                        name: "logali.sapui5.view.DlgView",
                        controller: oFragmentController
                    }).then(function (oDialog) {
                        oView.addDependent(oDialog);
                        return oDialog;
                    });
                }
                this._pDialog.then(function (oDialog) {
                    oDialog.open();
                });
            },


        });
    });

