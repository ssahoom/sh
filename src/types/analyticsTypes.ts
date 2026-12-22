/**
 * @fileoverview Analytics data types for ingesting and structuring campaign performance metrics.
 * This file defines the contract for incoming data from external sources (e.g., Instagram API).
 * All metrics must be time-stamped and tied to a specific campaign ID for robust analysis.
 */

/**
 * Defines the possible types of metrics we track.
 * @typedef {'CTR' | 'Engagement' | 'Reach' | 'Conversion' | 'SurveyResponse'} MetricType
 */

/**
 * Represents a single record of campaign performance data.
 * @typedef {object} MetricRecord
 * @property {string} campaignId - Unique identifier for the specific A/B test campaign.
 * @property {Date} timestamp - Time of the recorded event (ISO 8601 format).
 * @property {MetricType} metricType - The type of data recorded (e.g., 'CTR', 'Engagement').
 * @property {string} platform - Source platform (e.g., 'Instagram', 'Facebook').
 * @property {number} value - The quantitative value of the metric (e.g., 0.05 for 5% CTR).
 * @property {object} [context={}] - Optional context data (e.g., 'variation_A' or 'variation_B').
 */

/**
 * Represents a detailed survey response, used for qualitative analysis.
 * @typedef {object} SurveyResponse
 * @property {string} responseId - Unique ID for the specific response.
 * @property {string} campaignId - ID linking the response back to the campaign.
 * @property {Date} submissionTimestamp - Time the response was submitted.
 * @property {string} targetAudienceSegment - Segment the user belongs to (e.g., '40s_Housewife', '50s_NewParent').
 * @property {number} satisfactionScore - User satisfaction score (e.g., 1 to 5).
 * @property {string} openTextFeedback - Unstructured feedback provided by the user.
 * @property {boolean} isPositiveSentiment - Pre-analyzed flag for sentiment.
 */

/**
 * Defines the structure for a complete data ingestion payload.
 * @typedef {object} IngestionPayload
 * @property {MetricRecord[]} metrics - Array of quantitative performance records.
 * @property {SurveyResponse[]} surveys - Array of qualitative survey responses.
 * @property {string} sourceIdentifier - Identifier confirming data source integrity (e.g., 'Instagram_API_v1').
 */

// Exporting types for use in other services
export {
    MetricRecord,
    SurveyResponse,
    IngestionPayload,
    MetricType
};