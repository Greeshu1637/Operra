import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Star, Clock, Flame, ArrowLeft } from "lucide-react";
import { getTodayMenu } from "../../services/studentService";
import PageHeader from "../../components/PageHeader";
import Card from "../../components/Card";
import LoadingState from "../../components/LoadingState";
import Badge from "../../components/Badge";

export default function StudentMessToday() {
  const [menu, setMenu] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getTodayMenu().then((data) => {
      setMenu(data);
      setLoading(false);
    });
  }, []);

  if (loading) return <LoadingState />;

  const meals = Object.entries(menu).filter(([key]) => !["date", "day"].includes(key));

  return (
    <div className="space-y-6">
      <div>
        <Link 
          to="/student/mess" 
          className="mb-4 inline-flex items-center gap-2 text-sm font-medium text-indigo-600 hover:text-indigo-700"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Weekly Menu
        </Link>
        <PageHeader 
          title="Today's Menu" 
          subtitle={`${menu.day}, ${new Date(menu.date).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}`}
        />
      </div>

      {/* Stats Overview */}
      <div className="grid gap-4 sm:grid-cols-3">
        <Card className="p-6 bg-gradient-to-br from-indigo-50 to-purple-50">
          <div className="text-center">
            <p className="text-3xl font-bold text-indigo-600">{meals.length}</p>
            <p className="text-sm text-slate-600 mt-1">Meals Today</p>
          </div>
        </Card>
        <Card className="p-6 bg-gradient-to-br from-amber-50 to-orange-50">
          <div className="text-center">
            <p className="text-3xl font-bold text-amber-600">
              {meals.reduce((sum, [_, m]) => sum + (m.rating || 0), 0) / meals.length}
            </p>
            <p className="text-sm text-slate-600 mt-1">Avg Rating</p>
          </div>
        </Card>
        <Card className="p-6 bg-gradient-to-br from-emerald-50 to-teal-50">
          <div className="text-center">
            <p className="text-3xl font-bold text-emerald-600">
              {meals.reduce((sum, [_, m]) => sum + (m.calories || 0), 0)}
            </p>
            <p className="text-sm text-slate-600 mt-1">Total Calories</p>
          </div>
        </Card>
      </div>

      {/* Meal Cards */}
      <div className="grid gap-6 lg:grid-cols-2">
        {meals.map(([mealName, mealData]) => (
          <Card key={mealName} className="p-6 hover:shadow-lg transition-all">
            <div className="mb-4 flex items-start justify-between">
              <div>
                <h3 className="text-2xl font-bold capitalize text-slate-800">{mealName}</h3>
                <div className="mt-2 flex items-center gap-2">
                  <Clock className="h-4 w-4 text-slate-400" />
                  <span className="text-sm text-slate-600">{mealData.time}</span>
                </div>
              </div>
              <Badge variant="primary">{mealData.type}</Badge>
            </div>

            <div className="mb-4 space-y-2">
              <h4 className="text-sm font-semibold text-slate-700">Menu Items</h4>
              <div className="grid gap-2">
                {mealData.items.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3 rounded-lg bg-slate-50 p-3">
                    <div className="h-2 w-2 rounded-full bg-indigo-500"></div>
                    <span className="text-sm text-slate-700">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-slate-100 pt-4">
              <div className="flex items-center gap-2">
                <Flame className="h-4 w-4 text-orange-500" />
                <span className="text-sm font-medium text-slate-700">{mealData.calories} cal</span>
              </div>
              <div className="flex items-center gap-2">
                <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                <span className="text-sm font-medium text-slate-700">{mealData.rating}</span>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Actions */}
      <Card className="p-6 bg-gradient-to-br from-slate-50 to-slate-100">
        <div className="text-center">
          <h3 className="mb-2 text-lg font-semibold text-slate-800">How was the food today?</h3>
          <p className="mb-4 text-sm text-slate-600">Your feedback helps improve our service</p>
          <Link to="/student/mess/feedback">
            <button className="rounded-xl bg-gradient-to-r from-indigo-600 to-indigo-500 px-6 py-3 font-semibold text-white shadow-lg hover:shadow-xl transition-all">
              Rate Today's Meals
            </button>
          </Link>
        </div>
      </Card>
    </div>
  );
}
