sap.ui.define([
    "sap/m/MessageToast",
    "sap/m/MessageBox",
    "sap/m/Dialog",
    "sap/m/Button",
    "sap/m/Input",
    "sap/m/Label",
     "sap/m/ComboBox",
    "sap/ui/core/ListItem",
    "sap/ui/layout/form/SimpleForm",
    "sap/ui/unified/FileUploader"
], function (MessageToast, MessageBox, Dialog, Button, Input, Label, ComboBox,  ListItem, SimpleForm, FileUploader) {
    'use strict';

    return {
        _pDialog: null,
        _oFile: null, // ✅ Store file reference here

        uploadHandler: function (oContext, aSelectedContexts) {
             let oInput = new ComboBox({
                width: "100%",
                placeholder: "Select Sales Org",
                items: {
                    path: "/SalesOrgVH",
                    template: new ListItem({
                        key: "{SalesOrg}",
                        text: "{SalesOrg} - {Description}"
                    })
                }
            });

            let oFileUploader = new FileUploader({
                width: "100%",
                placeholder: "Choose file",
                change: function (oEvent) {
                    // ✅ Capture the file when user selects it
                    let oFiles = oEvent.getParameter("files");
                    this._oFile = oFiles && oFiles.length > 0 ? oFiles[0] : null;
                }.bind(this)
            });

            let oForm = new SimpleForm({
                content: [
                    new Label({ text: "Sales Org" }),
                    oInput,
                    new Label({ text: "File" }),
                    oFileUploader
                ]
            });

            this._pDialog = new Dialog({
                title: "Upload",
                content: [oForm],
                beginButton: new Button({
                    text: "Submit",
                    press: function () {
                        let sPur = oInput.getValue();

                        if (!sPur) {
                            MessageToast.show("Please enter a sales Org.");
                            return;
                        }

                        if (!this._oFile) {
                            MessageToast.show("Please select a file.");
                            return;
                        }

                        const oReader = new FileReader();

                        oReader.onload = function (e) {
                            let binary = "";
                            const bytes = new Uint8Array(e.target.result);
                            for (let i = 0; i < bytes.byteLength; i++) {
                                binary += String.fromCharCode(bytes[i]);
                            }
                            const sBase64 = btoa(binary);
                            let sActionName = "com.sap.gateway.srvd.zsd_cusso_req.v0001.uploadFile";
                            let parameters = [];
                            parameters.push({ name: "file_name", value: this._oFile.name });
                            parameters.push({ name: "mime_type", value: this._oFile.type });
                            parameters.push({ name: "sales_org", value: oInput.getValue()  });
                            parameters.push({ name: "file_content", value: sBase64 });

                            const oContext = this._controller.getExtensionAPI().getModel().bindContext("/ZP_CUSSO_REQ").getBoundContext();
                            let mParameters = {
                                contexts: oContext,
                                label: 'Upload',
                                invocationGrouping: "ChangeSet",
                                parameterValues: parameters,
                                skipParameterDialog: true
                            };
                            this.editFlow.invokeAction(sActionName, mParameters).then(() => {
                                sap.m.MessageToast.show("File uploaded successfully");
                            })
                        
                            this._oFile = null; // ✅ Clear file reference after upload
                            this._pDialog.close();
                        }.bind(this);

                        oReader.onerror = function () {
                            MessageToast.show("Failed to read the file. Please try again.");
                        };

                        oReader.readAsArrayBuffer(this._oFile); // ✅ Now guaranteed to be a Blob
                    }.bind(this)
                }),
                endButton: new Button({
                    text: "Close",
                    press: () => {
                        this._oFile = null; // ✅ Clear file reference on cancel too
                        this._pDialog.close();
                    }
                })
            });

            this._pDialog.open();
        }
    };
});