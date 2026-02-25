sap.ui.define([
	"sap/ui/core/util/MockServer",
	"sap/ui/model/json/JSONModel",
	"sap/base/Log",
	"sap/base/util/UriParameters"
],
/**
 * @param {typeof sap.ui.core.util.MockServer} MockServer
 * @param {typeof sap.ui.model.json.JSONModel} JSONModel
 * @param {typeof sap.base.Log} Log
 * @param {typeof sap.base.util.UriParameters} UriParameters
 *  
 * 
 * */
function (MockServer, JSONModel, Log, UriParameters) {
	"use strict";
	var _sAppPath = "logaligroup/sapui5/", 
		_sJsonFilesPath = _sAppPath + "localServices/mockdata";

	var oMockServer;

	return {
		/**
		 * Inicializa el mock server.
		 * @param {object} [oOptionsParameter] Parámetros opcionales
		 * @returns {Promise} Una promesa que se resuelve cuando el mock server está listo
		 */
		init: function (oOptionsParameter) {
			var oOptions = oOptionsParameter || {};

			return new Promise(function (fnResolve, fnReject) {
				var sManifestUrl = sap.ui.require.toUrl(_sAppPath + "manifest.json"),
					oManifestModel = new JSONModel(sManifestUrl);

				oManifestModel.attachRequestCompleted(function () {
					var oUriParameters = new UriParameters(window.location.href);

					// Parsear el manifest para obtener la URI de metadata local
					var sJsonFilesUrl = sap.ui.require.toUrl(_sJsonFilesPath);
					var oMainDataSource = oManifestModel.getProperty("/sap.app/dataSources/mainService");
					var sMetadataUrl = sap.ui.require.toUrl(_sAppPath + oMainDataSource.settings.localUri);

					// Asegurar que hay una barra diagonal al final (trailing slash)
					var sMockServerUrl = oMainDataSource.uri && new URI(oMainDataSource.uri).absoluteTo(sap.ui.require.toUrl(_sAppPath)).toString();

					// Crear una instancia de mock server o detener la existente para reiniciar
					if (!oMockServer) {
						oMockServer = new MockServer({
							rootUri: sMockServerUrl
						});
					} else {
						oMockServer.stop();
					}

					// Configurar el mock server con un retraso simular 
					MockServer.config({
						autoRespond: true,
						autoRespondAfter: oOptions.delay || oUriParameters.get("serverDelay") || 500
					});

					// Simular el servicio
					oMockServer.simulate(sMetadataUrl, {
						sMockdataBaseUrl: sJsonFilesUrl,
						bGenerateMissingMockData: true
					});
                    // Variable para capturar las peticiones del servidor
                    var aRequests = oMockServer.getRequests();

                    // Función auxiliar para componer una respuesta de error para cada petición
                    var fnResponse = function (iErrCode, sMessage, aRequest) {
                        aRequest.response = function (oXhr) {
                            oXhr.respond(iErrCode, { "Content-Type": "text/plain;charset=utf-8" }, sMessage);
                        };
                    };

                    // Lógica dentro de la función init (después de oMockServer.simulate)
                    // --- Simular errores de metadata ---
                    if (oOptions.metadataError || oUriParameters.get("metadataError")) {
                        aRequests.forEach(function (aEntry) {
                            if (aEntry.path.toString().indexOf("$metadata") > -1) {
                                fnResponse(500, "metadata Error", aEntry);
                            }
                        });
                    }

				oManifestModel.attachRequestFailed(function () {
					fnReject(new Error("Failed to load manifest for MockServer"));
				});
                var sErrorParam = oOptions.errorType || oUriParameters.get("errorType");
                var iErrorCode = sErrorParam === "badRequest" ? 400 : 500;

                if (sErrorParam) {
                    aRequests.forEach(function (aEntry) {
                        fnResponse(iErrorCode, sErrorParam, aEntry);
                    });
                }

                // Configurar peticiones y arrancar el servidor
                oMockServer.setRequests(aRequests);
                oMockServer.start();

				Log.info("Running the app with mock data");
				fnResolve();
			});

			oManifestModel.attachRequestFailed(function () {
				var sError = "Failed to load the application manifest";
				Log.error(sError);
				fnReject(new Error(sError));
			});
		});
	}
};
    return oMockServerInterface;
});



