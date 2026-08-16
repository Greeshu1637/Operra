import { useState } from "react";
import { Star } from "lucide-react";
import PageHeader from "../../components/PageHeader";
import Card from "../../components/Card";
import Input from "../../components/Input";
import Select from "../../components/Select";
import Textarea from "../../components/Textarea";
import Button from "../../components/Button";

export default function StudentMessFeedback() {
  const [rating, setRating] = useState(0);
  const [hoveredRating, setHoveredRating] = useState(0);

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Feedback submitted successfully!");
  };

  return (
    <div>
      <PageHeader title="Food Feedback" subtitle="Help us improve your dining experience" />

      <Card className="max-w-2xl p-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          <Select
            label="Meal Type"
            required
            options={[
              { value: "", label: "Select meal" },
              { value: "breakfast", label: "Breakfast" },
              { value: "lunch", label: "Lunch" },
              { value: "snacks", label: "Snacks" },
              { value: "dinner", label: "Dinner" },
            ]}
          />

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Overall Rating <span className="text-red-500">*</span>
            </label>
            <div className="flex gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  onMouseEnter={() => setHoveredRating(star)}
                  onMouseLeave={() => setHoveredRating(0)}
                  className="transition hover:scale-110"
                >
                  <Star
                    className={`h-10 w-10 ${
                      star <= (hoveredRating || rating)
                        ? "fill-amber-400 text-amber-400"
                        : "text-slate-300"
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <Select
              label="Food Quality"
              required
              options={[
                { value: "", label: "Select" },
                { value: "excellent", label: "Excellent" },
                { value: "good", label: "Good" },
                { value: "average", label: "Average" },
                { value: "poor", label: "Poor" },
              ]}
            />
            <Select
              label="Taste"
              required
              options={[
                { value: "", label: "Select" },
                { value: "excellent", label: "Excellent" },
                { value: "good", label: "Good" },
                { value: "average", label: "Average" },
                { value: "poor", label: "Poor" },
              ]}
            />
            <Select
              label="Hygiene"
              required
              options={[
                { value: "", label: "Select" },
                { value: "excellent", label: "Excellent" },
                { value: "good", label: "Good" },
                { value: "average", label: "Average" },
                { value: "poor", label: "Poor" },
              ]}
            />
            <Select
              label="Quantity"
              required
              options={[
                { value: "", label: "Select" },
                { value: "excellent", label: "Excellent" },
                { value: "good", label: "Good" },
                { value: "average", label: "Average" },
                { value: "poor", label: "Poor" },
              ]}
            />
          </div>

          <Textarea
            label="Additional Comments"
            rows={4}
            placeholder="Share your feedback or suggestions..."
          />

          <Button type="submit" variant="primary" className="w-full">
            Submit Feedback
          </Button>
        </form>
      </Card>
    </div>
  );
}
