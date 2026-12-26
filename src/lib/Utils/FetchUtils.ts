import { StringBuilder } from "./Stringbuilder";
import * as signalR from "@microsoft/signalr";
import { Utils } from "./Utils";
import { SerializableMap } from "./SerializableMap";
import { EnumEvent, EnumToastType } from "../Enums";
import { manual } from "rimraf";
import { SerializeUtils } from "./SerializeUtils";
import { Selector } from "./Selector";
import { ResultContent } from "./ResultContent";

export class FetchUtils {
    public static PostData = (url: string, form: string | Selector | undefined, parameters: Record<string, any> | undefined, filesUpload: Array<File>, 
        doneCallback: Function | undefined, failCallback: Function | undefined) => {
            // Manage files
            const formData = new FormData();
            
            if (Utils.IsNotEmpty(filesUpload)) {
                for (let i = 0; i < filesUpload.length; i++) {
                    formData.append("file" + i, filesUpload[i]);
                }
            }

            // Form data
            if (Utils.IsNotNull(form) && form !== "") {
                let formElement: HTMLFormElement;
                if (form instanceof Selector) {
                    formElement = form.First() as HTMLFormElement;
                } else {
                    formElement = new Selector(`#${form}`).First() as HTMLFormElement;
                }

                formData.append("form", JSON.stringify(SerializeUtils.GetFormData(formElement).toJSON()));
            }
            // Query parameters
            if (Utils.IsNotEmpty(parameters)) {
                const dataMap: SerializableMap<string, any> = new SerializableMap();

                for (const key in parameters) {
                    const value = parameters[key];

                    dataMap.set(key, value);
                }

                formData.append("parameters", JSON.stringify(dataMap.toJSON()));
            }
            // Need to be replaced by fetch, axios dont work on application use webpack and this library
            fetch(url, {
                method: "POST",
                body: formData,
                redirect: "follow",
            })
                .then((response: Response) => {
                    // If manualy redirect
                    if (response.redirected) {
                        // Redirect manualy browser to new URL
                        window.location.href = response.url;
                        return;
                    }
                    
                    // Return JSON response
                    return response.json();
                })
                .then((response) => {
                    try {
                        const jsonResponse: ResultContent = new ResultContent(response.State, response.Title, response.Message, response.Data);
                        if (jsonResponse.State === "success") {
                            doneCallback?.(jsonResponse);
                        } else {
                            if (failCallback) {
                                failCallback?.(jsonResponse);
                            } else {
                                Utils.DisplayToast(EnumToastType.Error, jsonResponse.Title, jsonResponse.Message, 5000);
                            }
                        }
                    } finally {
                        // TODO
                    }
                })
                .catch((error) => {
                    try {
                        failCallback?.(error);
                    } catch(err) {
                        Utils.DisplayToast(EnumToastType.Error, "Error happens during fetch's request", err as string, 5000);
                    }
                });
    }

    /**
     * Change the language of the application.
     * 
     * @param language New language to be set
     * @param failCallback Callback function in case of failure
     * @param rootUrl Root URL of the application
     */
    public static ChangeLanguage = (language: string, failCallback: Function = new Function(), rootUrl = "") => {
            const url = "/api/Language/ChangeLanguage";

            const parameters: Object = {
                "newLanguage": language,
            };

            const constructedUrl = FetchUtils.GetConstructedUrl(rootUrl, url, parameters);
            
            FetchUtils.PostData(constructedUrl, "", parameters, new Array(), () => {
                window.location.reload();
            }, failCallback);
    }

    /**
     * Construct a URL with the given root URL, relative URL, and query parameters.
     * 
     * @param rootUrl Root URL of the application
     * @param url Relative URL to be constructed
     * @param parameters Query parameters to append to the URL
     * @returns Constructed URL with query parameters appended
     */
    private static GetConstructedUrl = (rootUrl: string, url: string, parameters: Record<string, any>) => {
        const sbUrl: StringBuilder = new StringBuilder("");

        sbUrl.Append(url);
        for (const key in parameters) {
            if (!sbUrl.Contains("?")) {
                sbUrl.Append("?").Append(key).Append("=").Append(parameters[key]);
            } else {
                sbUrl.Append("&").Append(key).Append("=").Append(parameters[key]);
            }
        }

        return sbUrl.ToString();
    }

    /**
     * Get connection with signalR
     * 
     * @param url Url of the hub
     * @returns Connection with signalR
     */
    private static GetSignalRConnection = (url: string): signalR.HubConnection => {
        return new signalR.HubConnectionBuilder().withUrl(url).build();
    }

    /**
     * Get connection with signalR and listen from signalR
     * 
     * @param url Url of the hub
     * @param methodName Method name in hub
     * @param callback Callback function when hub send data
     * @returns Connection with signalR
     */
    public static GetDataFromSignalR = async (url: string, methodName: string, callback: Function) => {
        // Prepare the connection to the signalR hub
        const connection: signalR.HubConnection = this.GetSignalRConnection(url);
        // Execute this function on message reception
        connection.on(methodName, (message) => {
            try {
                callback?.(message);
            } catch(err) {
                console.error(`Error happens when receiving message from ${url} : `, err);
            }
        });
        // Start the connection
        await connection.start();

        return connection;
    }

    /**
     * Invoke a method into a signalR Hub
     * @param url Url of the hub
     * @param methodName Method name in hub
     * @param params Params to send to the Hub method
     * @returns Connection with signalR
     */
    public static InvokeSignalRMethod = async (url: string, methodName: string, ...params: any[]) => {
        // Prepare the connection to the signalR hub
        const connection: signalR.HubConnection = this.GetSignalRConnection(url);
        // Start the connection
        await connection.start();

        connection.invoke(methodName, params);

        return connection;
    }
}