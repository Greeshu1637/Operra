import { useState } from "react";
import PageHeader from "../../components/PageHeader";
import Card from "../../components/Card";
import Input from "../../components/Input";
import Select from "../../components/Select";
import Button from "../../components/Button";

export default function MessWaste() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div>
      <PageHeader title="Food Waste Tracking" subtitle="Record and monitor food waste" />

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="p-6">
          <h3 className="mb-4 text-lg font-semibold text-slate-800">Record Today's Waste</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input type="number" label="Food Cooked (kg)" placeholder="120" required />
            <Input type="number" label="Food Served (kg)" placeholder="105" required />
            <Input type="number" label="Food Remaining (kg)" placeholder="15" required />
            <Input type="number" label="Food Wasted (kg)" placeholder="5" required />
            <Select
              label="Waste Category"
              required
              options={[
                { value: "", label: "Select category" },
                { value: "cooked", label: "Cooked Food" },
                { value: "raw", label: "Raw Food" },
                { value: "plate", label: "Plate Waste" },
                { value: "other", label: "Other" },
              ]}
            />
            <Button type="submit" variant="primary" className="w-full">
              {submitted ? "✓ Recorded" : "Record Waste"}
            </Button>
          </form>
        </Card>

        <Card className="p-6">
          <h3 className="mb-4 text-lg font-semibold text-slate-800">Today's Summary</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between rounded-xl bg-slate-50 p-4">
              <span className="text-slate-700">Food Cooked</span>
              <span className="font-bold text-slate-800">120 kg</span>
            </div>
            <div className="flex items-center justify-between rounded-xl bg-slate-50 p-4">
              <span className="text-slate-700">Food Served</span>
              <span className="font-bold text-slate-800">105 kg</span>
            </div>
            <div className="flex items-center justify-between rounded-xl bg-emerald-50 p-4">
              <span className="text-emerald-700">Food Remaining</span>
              <span className="font-bold text-emerald-800">15 kg</span>
            </div>
            <div className="flex items-center justify-between rounded-xl bg-orange-50 p-4">
              <span className="text-orange-700">Food Wasted</span>
              <span className="font-bold text-orange-800">5 kg (4.2%)</span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
