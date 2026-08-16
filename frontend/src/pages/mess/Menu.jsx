import { useState, useEffect } from "react";
import { Edit2 } from "lucide-react";
import { getMenuForEdit } from "../../services/messService";
import PageHeader from "../../components/PageHeader";
import Card from "../../components/Card";
import Button from "../../components/Button";
import LoadingState from "../../components/LoadingState";
import Badge from "../../components/Badge";

export default function MessMenu() {
  const [menu, setMenu] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editMode, setEditMode] = useState(false);

  useEffect(() => {
    getMenuForEdit().then((res) => {
      setMenu(res);
      setLoading(false);
    });
  }, []);

  if (loading) return <LoadingState />;

  return (
    <div>
      <PageHeader
        title="Menu Management"
        subtitle="Manage today's mess menu"
        actions={
          <Button variant={editMode ? "secondary" : "primary"} icon={Edit2} size="sm" onClick={() => setEditMode(!editMode)}>
            {editMode ? "Cancel Edit" : "Edit Menu"}
          </Button>
        }
      />

      <div className="grid gap-6 lg:grid-cols-2">
        {Object.entries(menu).map(([meal, details]) => (
          <Card key={meal} className="p-6">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-lg font-bold capitalize text-slate-800">{meal}</h3>
              <Badge variant="primary">{details.time}</Badge>
            </div>
            {editMode ? (
              <textarea
                defaultValue={details.items.join("\n")}
                rows={6}
                className="w-full rounded-xl border border-slate-200 p-3 text-sm"
                placeholder="Enter menu items (one per line)"
              />
            ) : (
              <div className="space-y-2">
                {details.items.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-slate-700">
                    <span className="text-indigo-600">•</span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            )}
          </Card>
        ))}
      </div>

      {editMode && (
        <div className="mt-6 flex justify-end gap-3">
          <Button variant="secondary" onClick={() => setEditMode(false)}>
            Cancel
          </Button>
          <Button variant="primary" onClick={() => { alert("Menu updated!"); setEditMode(false); }}>
            Save Changes
          </Button>
        </div>
      )}
    </div>
  );
}
