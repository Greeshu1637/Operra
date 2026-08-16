import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Star, Calendar, Utensils, TrendingUp } from "lucide-react";
import { getWeeklyMenu } from "../../services/studentService";
import PageHeader from "../../components/PageHeader";
import Card from "../../components/Card";
import LoadingState from "../../components/LoadingState";
import Badge from "../../components/Badge";

export default function StudentMess() {
  const [weeklyMenu, setWeeklyMenu] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getWeeklyMenu().then((data) => {
      setWeeklyMenu(data);
      setLoading(false);
    });
  }, []);

  if (loading) return <LoadingState />;

  const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
  const meals = ["breakfast", "lunch", "snacks", "dinner"];

  return (
    <div className="space-y-6">
      <PageHeader 
        title="Weekly Mess Menu" 
        subtitle="Complete meal schedule for the week"
      />

      {/* Quick Actions */}
      <div className="grid gap-4 sm:grid-cols-3">
        <Link to="/student/mess/today">
          <Card hover className="p-6">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-purple-500 text-white">
                <Utensils className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-semibold text-slate-800">Today's Menu</h3>
                <p className="text-xs text-slate-500">View today's meals</p>
              </div>
            </div>
          </Card>
        </Link>

        <Link to="/student/mess/feedback">
          <Card hover className="p-6">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-amber-500 to-orange-500 text-white">
                <Star className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-semibold text-slate-800">Rate Food</h3>
                <p className="text-xs text-slate-500">Share feedback</p>
              </div>
            </div>
          </Card>
        </Link>

        <Card className="p-6 bg-gradient-to-br from-slate-50 to-slate-100">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-slate-600">
              <TrendingUp className="h-6 w-6" />
            </div>
            <div>
              <h3 className="font-semibold text-slate-800">This Week</h3>
              <p className="text-xs text-slate-500">7 days of meals</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Weekly Menu Grid */}
      {days.map((day) => (
        <Card key={day} className="p-6">
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600">
                <Calendar className="h-5 w-5" />
              </div>
              <h3 className="text-xl font-bold text-slate-800">{day}</h3>
            </div>
            {day === new Date().toLocaleDateString("en-US", { weekday: "long" }) && (
              <Badge variant="primary">Today</Badge>
            )}
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {meals.map((meal) => {
              const mealData = weeklyMenu[day][meal];
              return (
                <div key={meal} className="rounded-xl border border-slate-100 p-4 hover:shadow-md transition-all">
                  <div className="mb-3 flex items-center justify-between">
                    <h4 className="font-semibold capitalize text-slate-800">{meal}</h4>
                    <Badge variant="default" className="text-xs">{mealData.time}</Badge>
                  </div>
                  <ul className="space-y-1 text-sm text-slate-600">
                    {mealData.items.map((item, idx) => (
                      <li key={idx} className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-indigo-400"></span>
                        {item}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-3">
                    <span className="text-xs text-slate-500">{mealData.type}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>
      ))}
    </div>
  );
}
