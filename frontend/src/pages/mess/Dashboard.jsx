import { useEffect, useState } from "react";
import { Users, Utensils, TrendingDown, AlertTriangle, Clock, Star, ChefHat } from "lucide-react";
import { getMessDashboard } from "../../services/messService";
import PageHeader from "../../components/PageHeader";
import StatCard from "../../components/StatCard";
import Card from "../../components/Card";
import LoadingState from "../../components/LoadingState";
import Badge from "../../components/Badge";

export default function MessDashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getMessDashboard().then((res) => {
      setData(res);
      setLoading(false);
    });
  }, []);

  if (loading) return <LoadingState />;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="relative overflow-hidden rounded-[20px] bg-gradient-to-br from-emerald-600 via-emerald-500 to-teal-600 p-8 text-white shadow-xl">
        <div className="relative z-10">
          <h1 className="mb-2 text-3xl font-bold">Mess Operations Dashboard</h1>
          <p className="text-emerald-100">
            {new Date().toLocaleDateString("en-US", { 
              weekday: "long", 
              year: "numeric", 
              month: "long", 
              day: "numeric" 
            })}
          </p>
        </div>
        <div className="absolute right-0 top-0 h-full w-full opacity-10">
          <ChefHat className="absolute -right-10 -top-10 h-40 w-40" />
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard 
          title="Expected Students" 
          value={data.stats.expectedStudents} 
          icon={Users} 
          color="indigo"
        />
        <StatCard 
          title="Meals Served Today" 
          value={data.stats.mealsServed} 
          icon={Utensils} 
          color="cyan"
          trend="up"
          trendValue={`${Math.round((data.stats.mealsServed / data.stats.expectedStudents) * 100)}%`}
        />
        <StatCard 
          title="Food Remaining" 
          value={`${data.stats.foodRemaining} kg`} 
          icon={TrendingDown} 
          color="emerald"
        />
        <StatCard 
          title="Waste Today" 
          value={`${data.stats.wastePercentage}%`} 
          icon={AlertTriangle} 
          color={data.stats.wastePercentage > 5 ? "orange" : "emerald"}
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Today's Menu */}
        <Card className="p-6">
          <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold text-slate-800">
            <Utensils className="h-5 w-5 text-emerald-600" />
            Today's Menu
          </h3>
          <div className="space-y-3">
            {Object.entries(data.todayMenu).filter(([key]) => !["date", "day"].includes(key)).map(([meal, details]) => (
              <div key={meal} className="rounded-xl border border-slate-100 p-4 hover:shadow-md transition">
                <div className="mb-2 flex items-center justify-between">
                  <h4 className="font-medium capitalize text-slate-800">{meal}</h4>
                  <div className="flex items-center gap-2">
                    <Badge variant="default" className="text-xs">{details.time}</Badge>
                    <div className="flex items-center gap-1 text-xs text-amber-600">
                      <Star className="h-3 w-3 fill-current" />
                      <span>{details.rating}</span>
                    </div>
                  </div>
                </div>
                <p className="text-sm text-slate-600">{details.items.join(", ")}</p>
                <div className="mt-2 flex items-center justify-between text-xs text-slate-500">
                  <span>{details.type}</span>
                  <span>{details.calories} cal</span>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Meal Attendance */}
        <Card className="p-6">
          <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold text-slate-800">
            <Users className="h-5 w-5 text-emerald-600" />
            Today's Meal Attendance
          </h3>
          <div className="space-y-4">
            {Object.entries(data.attendance).filter(([k]) => k !== "total").map(([meal, count]) => {
              const percentage = Math.round((count / data.attendance.total) * 100);
              return (
                <div key={meal} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="capitalize text-sm font-medium text-slate-700">{meal}</span>
                    <div className="flex items-center gap-3">
                      <span className="text-xs text-slate-500">{percentage}%</span>
                      <span className="font-semibold text-slate-800">{count}</span>
                    </div>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
                    <div 
                      className="h-full bg-gradient-to-r from-emerald-500 to-emerald-600 transition-all"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>
              );
            })}
            <div className="mt-4 rounded-xl bg-emerald-50 border border-emerald-100 p-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-emerald-800">Total Capacity</span>
                <span className="text-lg font-bold text-emerald-600">{data.attendance.total}</span>
              </div>
            </div>
          </div>
        </Card>

        {/* Recent Feedback */}
        <Card className="p-6">
          <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold text-slate-800">
            <Star className="h-5 w-5 text-emerald-600" />
            Recent Feedback
          </h3>
          <div className="space-y-3">
            {data.recentFeedback && data.recentFeedback.length > 0 ? (
              data.recentFeedback.map((feedback) => (
                <div key={feedback.id} className="rounded-xl border border-slate-100 p-4">
                  <div className="mb-2 flex items-start justify-between">
                    <div>
                      <p className="text-sm font-medium text-slate-800">{feedback.student_name}</p>
                      <p className="text-xs text-slate-500">{feedback.meal} • {new Date(feedback.date).toLocaleDateString()}</p>
                    </div>
                    <div className="flex items-center gap-1 text-sm text-amber-600">
                      <Star className="h-4 w-4 fill-current" />
                      <span className="font-medium">{feedback.rating}</span>
                    </div>
                  </div>
                  {feedback.comments && (
                    <p className="text-sm text-slate-600">{feedback.comments}</p>
                  )}
                  <div className="mt-2 flex gap-2">
                    <Badge variant="default" className="text-xs">{feedback.quality}</Badge>
                    <Badge variant="default" className="text-xs">{feedback.quantity}</Badge>
                  </div>
                </div>
              ))
            ) : (
              <div className="py-8 text-center">
                <Star className="mx-auto h-12 w-12 text-slate-300 mb-3" />
                <p className="text-sm text-slate-500">No feedback yet today</p>
              </div>
            )}
          </div>
        </Card>

        {/* Quick Actions & Alerts */}
        <Card className="p-6">
          <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold text-slate-800">
            <AlertTriangle className="h-5 w-5 text-emerald-600" />
            Operations Status
          </h3>
          <div className="space-y-4">
            <div className="rounded-xl border border-slate-100 p-4">
              <div className="mb-2 flex items-center justify-between">
                <span className="text-sm font-medium text-slate-700">Food Cooked</span>
                <span className="text-lg font-bold text-slate-800">{data.stats.foodCooked} kg</span>
              </div>
              <div className="text-xs text-slate-500">Total prepared for today</div>
            </div>

            <div className="rounded-xl border border-slate-100 p-4">
              <div className="mb-2 flex items-center justify-between">
                <span className="text-sm font-medium text-slate-700">Food Waste</span>
                <span className="text-lg font-bold text-orange-600">{data.stats.foodWaste} kg</span>
              </div>
              <div className="text-xs text-slate-500">{data.stats.wastePercentage}% of total</div>
            </div>

            {data.stats.wastePercentage > 5 && (
              <div className="rounded-xl bg-amber-50 border border-amber-200 p-4">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="h-5 w-5 text-amber-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-amber-800">High Waste Alert</p>
                    <p className="text-xs text-amber-700 mt-1">
                      Waste is above 5% threshold. Consider reducing portions or quantities.
                    </p>
                  </div>
                </div>
              </div>
            )}

            <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-4">
              <div className="flex items-start gap-3">
                <Clock className="h-5 w-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-emerald-800">Next Meal</p>
                  <p className="text-xs text-emerald-700 mt-1">
                    Snacks at 16:30 - 17:30
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* ML Prediction Placeholder */}
      <Card className="p-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-100 text-purple-600">
            <TrendingDown className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-slate-800">Food Waste Prediction</h3>
            <p className="text-sm text-slate-500">ML-powered insights</p>
          </div>
        </div>
        <div className="rounded-xl border-2 border-dashed border-slate-200 bg-slate-50 p-8 text-center">
          <div className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-full bg-purple-100">
            <TrendingDown className="h-8 w-8 text-purple-600" />
          </div>
          <h4 className="mb-2 text-lg font-semibold text-slate-800">Prediction Engine Coming Soon</h4>
          <p className="text-sm text-slate-600 mb-4">
            AI-powered waste prediction will be available once sufficient historical data is collected.
          </p>
          <div className="inline-flex items-center gap-2 rounded-full bg-purple-100 px-4 py-2 text-sm font-medium text-purple-700">
            <Clock className="h-4 w-4" />
            Waiting for historical data
          </div>
        </div>
      </Card>
    </div>
  );
}
