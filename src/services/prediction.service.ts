
import type {
    PredictionRequest,
    PredictionResponse,
} from "@/types/prediction.types";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

function isPredictionResponse(
    data: unknown
): data is PredictionResponse {
    if (typeof data !== "object" || data === null) {
        return false;
    }

    const response = data as Record<string, unknown>;

    return (
        (response.label === 0 || response.label === 1) &&
        typeof response.label_name === "string" &&
        typeof response.confidence_score === "number" &&
        Number.isFinite(response.confidence_score) &&
        response.confidence_score >= 0 &&
        response.confidence_score <= 1 &&
        typeof response.model_name === "string" &&
        typeof response.feature_extractor === "string"
    );
}

export async function predictReview(
    text: string
): Promise<PredictionResponse> {
    if (!API_URL) {
        throw new Error("Backend API URL is not configured.");
    }

    const payload: PredictionRequest = { text };

    let response: Response;

    try {
        response = await fetch(`${API_URL.replace(/\/+$/, "")}/api/v1/predict`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(payload),
        });
    } catch {
        throw new Error(
            "Unable to connect to the backend. Please make sure your FastAPI server is running."
        );
    }

    if (!response.ok) {
        const errorMessage = await response.text().catch(() => "");

        throw new Error(
            errorMessage || `Prediction request failed (${response.status}).`
        );
    }

    let data: unknown;

    try {
        data = await response.json();
    } catch {
        throw new Error("The backend returned an invalid JSON response.");
    }

    if (!isPredictionResponse(data)) {
        throw new Error("The backend returned an unexpected prediction response.");
    }

    return data;
}
