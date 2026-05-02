sap.ui.define([
    "sap/ui/core/mvc/Controller",
    'sap/ui/model/json/JSONModel',
    '../model/InvoicesFormatter',
    'sap/ui/model/Filter',
    'sap/ui/model/FilterOperator'],
/**
 * @param {typeof sap.ui.core.mvc.Controller} Controller
 * @param {typeof sap.ui.model.json.JSONModel} JSONModel
 * @param {typeof sap.ui.model.Filter} Filter
 * @param {typeof sap.ui.model.FilterOperator} FilterOperator
 */
(Controller, JSONModel, InvoicesFormatter, Filter, FilterOperator) => {
    return Controller.extend("logali.sapui5.controller.InvoicesList", {
        formatter : InvoicesFormatter,
        onInit() {
            var oViewModel = new JSONModel({
                    usd: "USD", 
                    eur: "EUR"
            });
            this.getView().setModel(oViewModel, "currency");
        },
        onFilterInvoices(oEvent) {
            const aFilter = [];
            var sQuery = oEvent.getParameter("query");
            if (sQuery) {
                aFilter.push(new Filter("ProductName", FilterOperator.Contains, sQuery));
            }
            var oList = this.getView().byId("invoicesList");
            var oBinding = oList.getBinding("items");
            oBinding.filter(aFilter);
        }
    });
});