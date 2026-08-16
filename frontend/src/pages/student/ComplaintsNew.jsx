import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createComplaint } from "../../services/studentService";
import PageHeader from "../../components/PageHeader";
import Card from "../../components/Card";
import Input from "../../components/Input";
import Select from "../../components/Select";
import Textarea from "../../components/Textarea";
import Button from "../../components/Button";

export default function StudentComplaintsNew() {
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);
    
    await createComplaint(data);
    alert("Complaint submitted successfully!");
    navigate("/student/complaints");
  };

  return (
    <div>
      <PageHeader title="New Complaint" subtitle="Report an issue" />

      <Card className="max-w-2xl p-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          <Select
            name="category"
            label="Category"
            required
            options={[
              { value: "", label: "Select category" },
              { value: "Food", label: "Food Quality" },
              { value: "Hostel", label: "Hostel Maintenance" },
              { value: "Electrical", label: "Electrical" },
              { value: "Plumbing", label: "Plumbing" },
              { value: "Cleaning", label: "Cleaning" },
              { value: "Laundry", label: "Laundry" },
              { value: "Other", label: "Other" },
            ]}
          />

          <Input name="location" label="Location" placeholder="e.g., Block A, Room 302" required />

          <Select
            name="priority"
            label="Priority"
            required
            options={[
              { value: "", label: "Select priority" },
              { value: "Low", label: "Low" },
              { value: "Medium", label: "Medium" },
              { value: "High", label: "High" },
              { value: "Urgent", label: "Urgent" },
            ]}
          />

          <Textarea
            name="description"
            label="Description"
            placeholder="Describe the issue in detail..."
            rows={6}
            required
          />

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">Attach Image (Optional)</label>
            <div className="rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 p-8 text-center">
              <p className="text-sm text-slate-500">Image attachment coming soon</p>
            </div>
          </div>

          <div className="flex gap-3">
            <Button type="submit" variant="primary" loading={submitting} className="flex-1">
              Submit Complaint
            </Button>
            <Button type="button" variant="secondary" onClick={() => navigate("/student/complaints")}>
              Cancel
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
}
