export interface FeatureFlag {
  key: string;
  description: string;
  defaultValue: boolean;
  cities?: string[];
  rolloutPercentage?: number;
  userGroups?: string[];
}

export const FEATURE_FLAGS = {
  AI_RECOMMENDATIONS_V2: 'ai-recommendations-v2',
  SURGE_PRICING_DYNAMIC: 'surge-pricing-dynamic',
  HEALTHCARE_PRE_DIAGNOSIS: 'healthcare-pre-diagnosis',
  DIGITAL_TWIN_OVERLAY: 'digital-twin-overlay',
  SUPPLIER_AUTO_REORDER: 'supplier-auto-reorder',
  CITY_CHATBOT: 'city-chatbot',
  LOYALTY_PROGRAM: 'loyalty-program',
  SCHEDULED_RIDES: 'scheduled-rides',
  MULTI_STOP_DELIVERY: 'multi-stop-delivery',
  VEHICLE_TRACKING_REALTIME: 'vehicle-tracking-realtime',
  RESTAURANT_AI_INSIGHTS: 'restaurant-ai-insights',
  PREDICTIVE_MAINTENANCE: 'predictive-maintenance',
} as const;

export type FeatureFlagKey = (typeof FEATURE_FLAGS)[keyof typeof FEATURE_FLAGS];

export const flagDefinitions: Record<FeatureFlagKey, FeatureFlag> = {
  [FEATURE_FLAGS.AI_RECOMMENDATIONS_V2]: {
    key: FEATURE_FLAGS.AI_RECOMMENDATIONS_V2,
    description: 'AI-powered recommendation engine v2 using LightFM',
    defaultValue: false,
    cities: ['new-alamein'],
    rolloutPercentage: 10,
  },
  [FEATURE_FLAGS.SURGE_PRICING_DYNAMIC]: {
    key: FEATURE_FLAGS.SURGE_PRICING_DYNAMIC,
    description: 'Dynamic surge pricing based on real-time demand',
    defaultValue: false,
    rolloutPercentage: 50,
  },
  [FEATURE_FLAGS.HEALTHCARE_PRE_DIAGNOSIS]: {
    key: FEATURE_FLAGS.HEALTHCARE_PRE_DIAGNOSIS,
    description: 'AI pre-diagnosis assistant for healthcare module',
    defaultValue: true,
    cities: ['new-alamein'],
  },
  [FEATURE_FLAGS.DIGITAL_TWIN_OVERLAY]: {
    key: FEATURE_FLAGS.DIGITAL_TWIN_OVERLAY,
    description: 'Digital twin city map overlay for admin dashboard',
    defaultValue: false,
    rolloutPercentage: 0,
  },
  [FEATURE_FLAGS.SUPPLIER_AUTO_REORDER]: {
    key: FEATURE_FLAGS.SUPPLIER_AUTO_REORDER,
    description: 'Automatic reorder triggers based on inventory thresholds',
    defaultValue: false,
  },
  [FEATURE_FLAGS.CITY_CHATBOT]: {
    key: FEATURE_FLAGS.CITY_CHATBOT,
    description: 'AI city assistant chatbot in customer app',
    defaultValue: false,
    cities: ['new-alamein'],
  },
  [FEATURE_FLAGS.LOYALTY_PROGRAM]: {
    key: FEATURE_FLAGS.LOYALTY_PROGRAM,
    description: 'Customer loyalty points and rewards system',
    defaultValue: false,
  },
  [FEATURE_FLAGS.SCHEDULED_RIDES]: {
    key: FEATURE_FLAGS.SCHEDULED_RIDES,
    description: 'Schedule rides in advance',
    defaultValue: true,
  },
  [FEATURE_FLAGS.MULTI_STOP_DELIVERY]: {
    key: FEATURE_FLAGS.MULTI_STOP_DELIVERY,
    description: 'Multi-stop delivery routing',
    defaultValue: false,
  },
  [FEATURE_FLAGS.VEHICLE_TRACKING_REALTIME]: {
    key: FEATURE_FLAGS.VEHICLE_TRACKING_REALTIME,
    description: 'Real-time vehicle tracking on map',
    defaultValue: true,
  },
  [FEATURE_FLAGS.RESTAURANT_AI_INSIGHTS]: {
    key: FEATURE_FLAGS.RESTAURANT_AI_INSIGHTS,
    description: 'AI-powered insights for restaurant providers',
    defaultValue: false,
  },
  [FEATURE_FLAGS.PREDICTIVE_MAINTENANCE]: {
    key: FEATURE_FLAGS.PREDICTIVE_MAINTENANCE,
    description: 'Predictive city maintenance alerts',
    defaultValue: false,
  },
};
