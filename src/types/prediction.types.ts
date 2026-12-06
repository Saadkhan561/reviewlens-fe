
export interface PredictionRequest {
    text: string;
}

export interface PredictionResponse {
    label: 0 | 1;
    label_name: string;
    confidence_score: number;
    model_name: string;
    feature_extractor: string;
}
