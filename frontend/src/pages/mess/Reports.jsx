import { FileText } from "lucide-react";
import PageHeader from "../../components/PageHeader";
import Card from "../../components/Card";
import Button from "../../components/Button";
import EmptyState from "../../components/EmptyState";

export default function MessReports() {
  return (
    <div>
      <PageHeader title="Reports" subtitle="Generate and download mess reports" />

      <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Card className="p-6">
          <h3 className="mb-2 font-semibold text-slate-800">Daily Report</h3>
          <p className="mb-4 text-sm text-slate-600">Meal attendance and waste summary</p>
          <Button variant="outline" size="sm" className="w-full">Generate</Button>
        </Card>
        <Card className="p-6">
          <h3 className="mb-2 font-semibold text-slate-800">Weekly Report</h3>
          <p className="mb-4 text-sm text-slate-600">7-day consumption analysis</p>
          <Button variant="outline" size="sm" className="w-full">Generate</Button>
        </Card>
        <Card className="p-6">
          <h3 className="mb-2 font-semibold text-slate-800">Monthly Report</h3>
          <p className="mb-4 text-sm text-slate-600">Comprehensive monthly summary</p>
          <Button variant="outline" size="sm" className="w-full">Generate</Button>
        </Card>
      </div>

      <Card className="p-6">
        <EmptyState
          icon={FileText}
          title="No Reports Generated"
          description="Generate reports to view attendance, consumption, and waste data"
        />
      </Card>
    </div>
  );
}
