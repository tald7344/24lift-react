import axios from "axios";
import { EndPoints } from "~/constants/EndPoints";

const httpClient = axios.create({
    baseURL: EndPoints.sourceAPI
});

let mainTokenValue: string | null = null;

export const setMainToken = (token: string) => {
    mainTokenValue = token;
};

httpClient.interceptors.request.use(config => {
    // Use the mainToken if available
    if (mainTokenValue) {
        config.headers.Authorization = `Bearer ${mainTokenValue}`;
    }
    return config;
});

export default httpClient;