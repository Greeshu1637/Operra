import { useEffect, useState } from "react";
import { Plus } from "lucide-react";
import { getLaundryRequests, createLaundryRequest } from "../../services/studentService";
import PageHeader from "../../components/PageHeader";
import Card from "../../components/Card";
import Button from "../../components/Button";
import Badge from "../../components/Badge";
import Modal from "../../components/Modal";
import Input from "../../components/Input";
import Textarea from "../../components/Textarea";
import LoadingState from "../../components/LoadingState";
import EmptyState from "../../components/EmptyState";
import { Shirt } from "lucide-react";

export default function StudentLaundry() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    getLaundryRequests().then((res) => {
      setRequests(res);
      setLoading(false);
    });
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = {
      items: formData.get("items").split(",").map((i) => i.trim()),
      instructions: formData.get("instructions"),
      pickup: formData.get("pickup"),
      status: "Requested",
      requested: new Date().toISOString().split("T")[0],
      expectedReturn: formData.get("pickup"),
    };
    await createLaundryRequest(data);
    setShowModal(false);
    getLaundryRequests().then(setRequests);
  };

  if (loading) return <LoadingState />;

  const statusColors = {
    Requested: "default",
    Collected: "info",
    Washing: "warning",
    Ready: "success",
    Delivered: "success",
  };

  return (
    <div>
      <PageHeader
        title="Laundry Service"
        subtitle="Manage your laundry requests"
        actions={
          <Button variant="primary" icon={Plus} size="sm" onClick={() => setShowModal(true)}>
            New Request
          </Button>
        }
      />

      {requests.length === 0 ? (
        <EmptyState
          icon={Shirt}
          title="No Laundry Requests"
          description="You haven't created any laundry requests yet"
          action={<Button variant="primary" onClick={() => setShowModal(true)}>Create Request</Button>}
        />
      ) : (
        <div className="grid gap-6 lg:grid-cols-2">
          {requests.map((request) => (
            <Card key={request.id} className="p-6">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="font-semibold text-slate-800">Request #{request.id}</h3>
                <Badge variant={statusColors[request.status]}>{request.status}</Badge>
              </div>
              <div className="space-y-2 text-sm">
                <div>
                  <p className="font-medium text-slate-700">Items:</p>
                  <ul className="mt-1 space-y-1 text-slate-600">
                    {request.items.map((item, idx) => (
                      <li key={idx}>• {item}</li>
                    ))}
                  </ul>
                </div>
                <div className="grid grid-cols-2 gap-4 pt-3 border-t border-slate-100">
                  <div>
                    <p className="text-slate-500">Pickup</p>
                    <p className="font-medium text-slate-800">{new Date(request.pickup).toLocaleDateString()}</p>
                  </div>
                  <div>
                    <p className="text-slate-500">Expected Return</p>
                    <p className="font-medium text-slate-800">
                      {new Date(request.expectedReturn).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      <Modal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title="New Laundry Request"
        size="md"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <Textarea
            name="items"
            label="Items (comma separated)"
            placeholder="e.g., Shirts: 3, Pants: 2, Towels: 1"
            rows={3}
            required
          />
          <Input name="pickup" type="date" label="Pickup Date" required />
          <Textarea
            name="instructions"
            label="Special Instructions (Optional)"
            placeholder="Any specific requirements..."
            rows={3}
          />
          <Button type="submit" variant="primary" className="w-full">
            Create Request
          </Button>
        </form>
      </Modal>
    </div>
  );
}
