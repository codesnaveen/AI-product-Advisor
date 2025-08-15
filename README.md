# AI Product Advisor (React Native + Gemini API)

A lightweight mobile app that recommends products based on a natural language query.

## Features
- Clean React Native UI (Expo / Snack-ready)
- Google Gemini API integration (paste your API key in-app)
- Offline local ranking fallback
- Recommendation cards with match score and reason

## Usage
- Enter your query in the text box.
- (Optional) Paste your Gemini API key in Settings.
- Tap Get Recommendations.

## Notes
- Gemini prompt is strict JSON to ensure easy parsing.
- If no API key is provided or the request fails, a local ranking function is used.

High-Level Flow

User Input
   ⬇
App.js (onRecommend)
   ⬇
recommendProducts() in services/ai.js
   ├── If `geminiApiKey` → Call Gemini → Parse → Match with catalog
   └── Else → localFallbackRanking()
            ⬇
Category detection + filtering
Keyword-based ranking
Top N results
   ⬇
Results returned to App.js
   ⬇
FlatList renders RecommendationCard components

