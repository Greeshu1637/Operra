import { Brain } from "lucide-react";
import PageHeader from "../../components/PageHeader";
import Card from "../../components/Card";
import Badge from "../../components/Badge";

export default function MessPrediction() {
  return (
    <div>
      <PageHeader title="Food Demand Prediction" subtitle="AI-powered forecasting for meal planning" />

      <Card className="mb-6 bg-gradient-to-r from-indigo-50 to-purple-50 p-6">
        <div className="flex items-center gap-3">
          <Brain className="h-8 w-8 text-indigo-600" />
          <div>
            <h3 className="font-semibold text-slate-800">ML Prediction Engine</h3>
            <p className="text-sm text-slate-600">Status: Coming Soon</p>
          </div>
        </div>
      </Card>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="p-6">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-lg font-semibold text-slate-800">Tomorrow's Prediction</h3>
            <Badge variant="warning">Demo</Badge>
          </div>
          <div className="space-y-4">
            <div className="rounded-xl bg-slate-50 p-4">
              <p className="text-sm text-slate-500">Predicted Students</p>
              <p className="text-3xl font-bold text-indigo-600">520</p>
              <p className="mt-1 text-xs text-slate-400">Confidence: 85%</p>
            </div>
            <div className="rounded-xl bg-slate-50 p-4">
              <p className="text-sm text-slate-500">Recommended Cooking Quantity</p>
              <p className="text-3xl font-bold text-emerald-600">115 kg</p>
              <p className="mt-1 text-xs text-slate-400">Based on historical data</p>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="mb-4 text-lg font-semibold text-slate-800">Model Information</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-600">Model Status</span>
              <Badge variant="warning">Not Connected</Badge>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-600">Training Data</span>
              <span className="font-medium text-slate-800">Insufficient</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-600">Last Training</span>
              <span className="font-medium text-slate-800">-</span>
            </div>
          </div>
          <div className="mt-6 rounded-xl bg-indigo-50 p-4 text-sm text-indigo-700">
            <p className="font-medium mb-1">🤖 AI Features Coming Soon</p>
            <p className="text-xs text-indigo-600">
              Once sufficient historical data is collected, Operra will use machine learning
              to predict food demand, optimize cooking quantities, and reduce waste.
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
}
