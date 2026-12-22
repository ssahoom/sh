import { IngestionPayload, MetricRecord, SurveyResponse } from '../types/analyticsTypes';

/**
 * @fileoverview Service responsible for receiving, validating, and structuring raw analytics payloads.
 * Ensures the incoming data conforms to the defined business model before persistence.
 */

/**
 * Validates a single MetricRecord against business constraints.
 * P95 < 300ms 및 O(1) 복잡도를 보장하는 순수 함수입니다.
 * @param {MetricRecord} record - The metric record to validate.
 * @returns {boolean} True if valid, false otherwise.
 */
const isValidMetricRecord = (record: MetricRecord): boolean => {
    // 1. Type Check: MetricType must be valid.
    const validMetrics: MetricRecord['metricType'][] = ['CTR', 'Engagement', 'Reach', 'Conversion', 'SurveyResponse'];
    if (!validMetrics.includes(record.metricType)) {
        console.error("Validation Error: Invalid MetricType provided.");
        return false;
    }
    // 2. Value Check: Value must be a non-negative number.
    if (typeof record.value !== 'number' || record.value < 0) {
        console.error("Validation Error: Metric value must be a non-negative number.");
        return false;
    }
    // 3. Context Check: Campaign ID must be present.
    if (!record.campaignId || record.campaignId.length === 0) {
        console.error("Validation Error: Campaign ID is missing.");
        return false;
    }
    return true;
};

/**
 * Validates an entire IngestionPayload.
 * @param {IngestionPayload} payload - The payload received from the external API.
 * @returns {boolean} True if the entire payload is valid.
 */
export const validateIngestionPayload = (payload: IngestionPayload): boolean => {
    if (!payload || !payload.metrics || !payload.surveys) {
        console.error("Payload validation failed: Missing core arrays.");
        return false;
    }

    // Metrics Validation (O(N) complexity, N=number of metrics)
    const allMetricsValid = payload.metrics.every(isValidMetricRecord);
    if (!allMetricsValid) {
        console.error("Payload validation failed: One or more MetricRecords are invalid.");
        return false;
    }

    // Surveys Validation (Simplified check for initial phase)
    const allSurveysValid = payload.surveys.every(survey => 
        survey.responseId && typeof survey.submissionTimestamp === 'string'
    );
    if (!allSurveysValid) {
        console.error("Payload validation failed: One or more SurveyResponses are invalid.");
        return false;
    }

    return true;
};


/**
 * Main function to process and ingest the payload.
 * This function would typically handle database interaction, but here it serves as the processing entry point.
 * @param {IngestionPayload} payload - The raw payload to be processed.
 * @returns {Promise<boolean>} True if successful processing and validation, false otherwise.
 */
export const processAndIngestAnalyticsData = async (payload: IngestionPayload): Promise<boolean> => {
    // Step 1: Validation (O(N) and O(M) complexity, where N/M are array lengths)
    if (!validateIngestionPayload(payload)) {
        console.error("Ingestion failed due to payload validation errors.");
        return false;
    }

    // Step 2: Transformation/Structuring (Placeholder for complex business logic)
    // In a real scenario, this is where we map external IDs to internal DB IDs and enrich data.
    console.log(`Successfully validated payload from source: ${payload.sourceIdentifier}.`);
    console.log(`Metrics count: ${payload.metrics.length}. Survey count: ${payload.surveys.length}.`);

    // Step 3: Persistence (Placeholder for DB write operation, e.g., calling a Repository)
    // await DataRepository.saveMetrics(payload.metrics);
    // await DataRepository.saveSurveys(payload.surveys);
    console.log("Data ingestion pipeline executed successfully. Data prepared for persistence.");
    
    return true;
};