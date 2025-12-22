"use client";

import { useState } from "react";
import {
  IconBrain,
  IconLock,
  IconEye,
  IconShieldCheck,
  IconAlertTriangle,
  IconSparkles,
} from "@tabler/icons-react";

const aiFeatures = [
  {
    id: "threat-detection",
    title: "AI Threat Detection",
    description:
      "Analyze network traffic and detect potential security threats using machine learning",
    icon: <IconBrain className="h-8 w-8" />,
    color: "from-blue-500 to-cyan-500",
  },
  {
    id: "deepfake-detection",
    title: "Deepfake Detection",
    description:
      "Verify media authenticity and detect manipulated images or videos",
    icon: <IconEye className="h-8 w-8" />,
    color: "from-purple-500 to-pink-500",
  },
  {
    id: "phishing-detection",
    title: "Phishing URL Scanner",
    description:
      "Scan URLs and emails to identify phishing attempts and malicious links",
    icon: <IconShieldCheck className="h-8 w-8" />,
    color: "from-green-500 to-emerald-500",
  },
  {
    id: "anomaly-detection",
    title: "Behavioral Anomaly Detection",
    description:
      "Monitor system behavior and detect unusual patterns that may indicate threats",
    icon: <IconAlertTriangle className="h-8 w-8" />,
    color: "from-orange-500 to-red-500",
  },
  {
    id: "dark-web-scan",
    title: "Dark Web Intelligence",
    description:
      "Search for compromised credentials and data breaches on the dark web",
    icon: <IconLock className="h-8 w-8" />,
    color: "from-gray-700 to-gray-900",
  },
  {
    id: "predictive-analytics",
    title: "Predictive Threat Analytics",
    description:
      "Predict potential security incidents before they occur using AI models",
    icon: <IconSparkles className="h-8 w-8" />,
    color: "from-yellow-500 to-amber-500",
  },
];

export default function AIFeaturesPage() {
  const [selectedFeature, setSelectedFeature] = useState<string | null>(null);
  const [input, setInput] = useState("");
  const [result, setResult] = useState<{
    success: boolean;
    error?: string;
    [key: string]: unknown;
  } | null>(null);
  const [loading, setLoading] = useState(false);

  const handleAnalyze = async () => {
    if (!selectedFeature || !input) return;

    setLoading(true);
    setResult(null);

    try {
      const response = await fetch(`/api/ai/${selectedFeature}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ data: input }),
      });

      const data = await response.json();
      setResult(data);
    } catch (error) {
      console.error("Error:", error);
      setResult({
        success: false,
        error: "Failed to process request. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  const selectedFeatureData = aiFeatures.find((f) => f.id === selectedFeature);

  return (
    <div className="min-h-screen py-20">
      <div className="mx-auto my-24 max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-16 text-center">
          <h1 className="text-5xl font-bold text-neutral-800 md:text-6xl lg:text-7xl dark:text-white">
            AI-Powered Security
          </h1>
          <p className="mt-4 text-lg font-semibold text-neutral-600 dark:text-neutral-400">
            Advanced machine learning tools to protect your digital
            infrastructure
          </p>
        </div>

        {/* Feature Grid */}
        <div className="mb-12 grid grid-cols-1 gap-6  md:grid-cols-2 lg:grid-cols-3">
          {aiFeatures.map((feature) => (
            <button
              key={feature.id}
              onClick={() => setSelectedFeature(feature.id)}
              className={`group relative overflow-hidden rounded-2xl border-2 p-6 text-left transition-all duration-300 hover:scale-105 ${
                selectedFeature === feature.id
                  ? "border-blue-500 bg-blue-50 dark:border-blue-400 dark:bg-blue-950/30"
                  : "border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-900"
              }`}
            >
              <div
                className={`mb-4 inline-flex rounded-xl bg-gradient-to-br ${feature.color} p-3 text-white`}
              >
                {feature.icon}
              </div>
              <h3 className="mb-2 text-xl font-bold text-neutral-800 dark:text-white">
                {feature.title}
              </h3>
              <p className="text-sm text-neutral-600 dark:text-neutral-400">
                {feature.description}
              </p>

              {selectedFeature === feature.id && (
                <div className="absolute right-4 top-4">
                  <div className="h-3 w-3 rounded-full bg-blue-500 animate-pulse" />
                </div>
              )}
            </button>
          ))}
        </div>

        {/* Analysis Section */}
        {selectedFeature && (
          <div className="mx-auto max-w-4xl">
            <div className="rounded-2xl border border-neutral-200 bg-white p-8 shadow-lg dark:border-neutral-800 dark:bg-neutral-900">
              <div className="mb-6 flex items-center gap-4">
                <div
                  className={`rounded-xl bg-gradient-to-br ${selectedFeatureData?.color} p-3 text-white`}
                >
                  {selectedFeatureData?.icon}
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-neutral-800 dark:text-white">
                    {selectedFeatureData?.title}
                  </h2>
                  <p className="text-sm text-neutral-600 dark:text-neutral-400">
                    Enter data below to analyze
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="mb-2 block text-sm font-medium text-neutral-700 dark:text-neutral-300">
                    Input Data
                  </label>
                  <textarea
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder={`Enter ${selectedFeatureData?.title.toLowerCase()} data...`}
                    rows={6}
                    className="w-full rounded-lg border border-neutral-300 bg-white px-4 py-3 text-neutral-800 placeholder-neutral-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-neutral-700 dark:bg-neutral-800 dark:text-white dark:placeholder-neutral-500"
                  />
                </div>

                <button
                  onClick={handleAnalyze}
                  disabled={loading || !input}
                  className="w-full rounded-lg bg-gradient-to-r from-blue-500 to-cyan-500 px-6 py-3 font-semibold text-white transition-all hover:from-blue-600 hover:to-cyan-600 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {loading ? (
                    <span className="flex items-center justify-center gap-2">
                      <svg className="h-5 w-5 animate-spin" viewBox="0 0 24 24">
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                          fill="none"
                        />
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        />
                      </svg>
                      Analyzing...
                    </span>
                  ) : (
                    "Analyze"
                  )}
                </button>

                {result && (
                  <div
                    className={`rounded-lg border p-6 ${
                      result.success
                        ? "border-green-200 bg-green-50 dark:border-green-800 dark:bg-green-950/30"
                        : "border-red-200 bg-red-50 dark:border-red-800 dark:bg-red-950/30"
                    }`}
                  >
                    <h3
                      className={`mb-3 text-lg font-semibold ${
                        result.success
                          ? "text-green-800 dark:text-green-300"
                          : "text-red-800 dark:text-red-300"
                      }`}
                    >
                      Analysis Results
                    </h3>
                    <pre className="overflow-x-auto rounded bg-white/50 p-4 text-sm text-neutral-800 dark:bg-black/20 dark:text-neutral-300">
                      {JSON.stringify(result, null, 2)}
                    </pre>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {!selectedFeature && (
          <div className="mx-auto max-w-2xl text-center">
            <div className="rounded-2xl border-2 border-dashed border-neutral-300 bg-neutral-50 p-12 dark:border-neutral-700 dark:bg-neutral-900/50">
              <IconSparkles className="mx-auto mb-4 h-16 w-16 text-neutral-400" />
              <p className="text-lg font-semibold text-neutral-600 dark:text-neutral-400">
                Select an AI feature above to get started with your security
                analysis
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
