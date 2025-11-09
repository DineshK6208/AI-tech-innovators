export enum ActiveView {
  Dashboard = 'AI on Watch',
  Chatbot = 'Insight Chatbot',
  NaturalQuery = 'Ask & You Shall Know',
  PredictiveAnalytics = 'Mini Predictive Analytics',
  ReportGenerator = 'Automated Report Generator',
  TwitterInsights = 'Twitter Insights',
  Settings = 'Settings',
}

export interface Metric {
  name: string;
  value: string;
  change: string;
  changeType: 'increase' | 'decrease';
  data: { month: string; value: number }[];
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

export interface NaturalQueryResult {
    title: string;
    summary: string;
    takeaway: string;
    chartData: { label: string; value: number }[];
}

export interface PredictionResult {
    prediction: string;
    confidence: string;
    rationale: string;
}

export interface GeneratedReport {
    executiveSummary: string;
    keyHighlights: string[];
    deepDive: string;
    salesByRegion: { name: string; value: number }[];
}

export interface Tweet {
    username: string;
    text: string;
}

export interface TwitterInsight {
    sentiment: 'Positive' | 'Neutral' | 'Negative';
    sentimentScore: number;
    keyThemes: string[];
    sampleTweets: Tweet[];
}