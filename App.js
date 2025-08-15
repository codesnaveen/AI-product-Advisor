// App.js
import React, { useState } from "react";
import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  FlatList,
  Linking,
} from "react-native";
import { recommendProducts } from "./services/ai";
import { PRODUCT_CATALOG } from "./productCatalog";
import RecommendationCard from "./components/RecommendationCard";

export default function App() {
  const [query, setQuery] = useState("");
  const [apiKey, setApiKey] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [results, setResults] = useState([]);
  const [showSettings, setShowSettings] = useState(false);
  const [useLocalFallback, setUseLocalFallback] = useState(true);

  const onRecommend = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await recommendProducts({
        userQuery: query.trim(),
        catalog: PRODUCT_CATALOG,
        geminiApiKey: apiKey.trim() || null,
        allowLocalFallback: useLocalFallback,
      });
      setResults(data.recommendations || []);
    } catch (e) {
      console.error(e);
      setError(e.message || "Something went wrong");
      setResults([]);
    } finally {
      setLoading(false);
    }
  };

  const Header = () => (
    <View style={{ paddingHorizontal: 16, paddingTop: 16, paddingBottom: 8 }}>
      <Text style={{ fontSize: 24, fontWeight: "700", color: "#111827" }}>
        AI Product Advisor
      </Text>
      <Text style={{ color: "#555", marginTop: 6 }}>
        Describe what you need. Example: “I need a lightweight laptop for travel
        with long battery life under $1200.”
      </Text>
    </View>
  );

  const SettingsPanel = () => (
    <View
      style={{
        backgroundColor: "#f2f4f7",
        borderTopWidth: 1,
        borderColor: "#e5e7eb",
      }}
    >
      <TouchableOpacity
        onPress={() => setShowSettings(!showSettings)}
        style={{
          padding: 16,
          flexDirection: "row",
          justifyContent: "space-between",
        }}
      >
        <Text style={{ fontWeight: "600" }}>
          {showSettings ? "Hide" : "Show"} Settings
        </Text>
        <Text>⚙️</Text>
      </TouchableOpacity>
      {showSettings && (
        <View style={{ paddingHorizontal: 16, paddingBottom: 16, gap: 10 }}>
          <Text style={{ fontWeight: "600", marginBottom: 6 }}>
            Google Gemini API Key (optional)
          </Text>
          <TextInput
            placeholder="Paste your Gemini API key"
            value={apiKey}
            onChangeText={setApiKey}
            autoCapitalize="none"
            autoCorrect={false}
            style={{
              borderWidth: 1,
              borderColor: "#d1d5db",
              padding: 12,
              borderRadius: 10,
              backgroundColor: "white",
            }}
          />
          <Text style={{ color: "#555" }}>
            If omitted, the app will use a local ranking fallback (no network
            call).
          </Text>
          <TouchableOpacity
            onPress={() => setUseLocalFallback(!useLocalFallback)}
            style={{ marginTop: 6, paddingVertical: 10 }}
          >
            <Text>Local fallback: {useLocalFallback ? "ON" : "OFF"}</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() =>
              Linking.openURL("https://ai.google.dev/gemini-api/docs")
            }
          >
            <Text
              style={{
                color: "#2563eb",
                textDecorationLine: "underline",
              }}
            >
              How to get a Gemini API key
            </Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "white" }}>
      <FlatList
        ListHeaderComponent={
          <>
            <Header />
            <View style={{ paddingHorizontal: 16, gap: 10 }}>
              <TextInput
                placeholder="Describe your needs..."
                value={query}
                onChangeText={setQuery}
                multiline
                numberOfLines={3}
                style={{
                  borderWidth: 1,
                  borderColor: "#d1d5db",
                  padding: 12,
                  borderRadius: 12,
                  backgroundColor: "#fff",
                  minHeight: 64,
                }}
              />
              <TouchableOpacity
                onPress={onRecommend}
                disabled={!query.trim() || loading}
                style={{
                  backgroundColor:
                    !query.trim() || loading ? "#cbd5e1" : "#111827",
                  paddingVertical: 14,
                  borderRadius: 12,
                  alignItems: "center",
                }}
              >
                {loading ? (
                  <ActivityIndicator />
                ) : (
                  <Text style={{ color: "white", fontWeight: "700" }}>
                    Get Recommendations
                  </Text>
                )}
              </TouchableOpacity>
            </View>
            <SettingsPanel />
            {error ? (
              <View style={{ padding: 16, backgroundColor: "#fef2f2" }}>
                <Text style={{ color: "#991b1b" }}>Error: {error}</Text>
              </View>
            ) : null}
            <View style={{ paddingHorizontal: 16, paddingVertical: 8 }}>
              <Text style={{ fontWeight: "700", color: "#111827" }}>
                {results.length
                  ? `Top matches (${results.length})`
                  : "No results yet"}
              </Text>
            </View>
          </>
        }
        data={results}
        keyExtractor={(item, idx) => String(item.id || idx)}
        renderItem={({ item, index }) => (
          <RecommendationCard item={item} index={index} />
        )}
        contentContainerStyle={{ paddingBottom: 40 }}
      />
    </SafeAreaView>
  );
}
