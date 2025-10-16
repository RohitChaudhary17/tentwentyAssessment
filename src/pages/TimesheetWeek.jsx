import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Layout from "../components/layout/Layout";
import WeeklyView from "../components/dashboard/WeeklyView";
import Button from "../components/ui/Button";
import { timesheetService } from "../services/timesheetService";
import { mockTimesheets } from "../data/mockTimesheets";

function TimesheetWeek() {
  const { weekId } = useParams();
  const navigate = useNavigate();
  const [weekData, setWeekData] = useState(null);
  const [entries, setEntries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchWeekData();
  }, [weekId]);

  const fetchWeekData = async () => {
    setLoading(true);
    setError(null);

    try {
      const week = mockTimesheets.find((w) => w.id === weekId);
      if (!week) {
        setError("Week not found");
        return;
      }
      setWeekData(week);


      const weekEntries = await timesheetService.getWeeklyEntries(weekId);
      setEntries(weekEntries);
    } catch (err) {
      setError("Failed to load timesheet data");
    } finally {
      setLoading(false);
    }
  };

  const handleAddEntry = async (entryData) => {
    try {
      const newEntry = await timesheetService.addTimesheetEntry(
        entryData
      );
      setEntries((prev) => [...prev, newEntry]);

      const totalHours = [...entries, newEntry].reduce(
        (sum, entry) => sum + entry.hours,
        0
      );
      setWeekData((prev) => ({
        ...prev,
        totalHours,
        status:
          totalHours >= 40
            ? "completed"
            : totalHours > 0
            ? "incomplete"
            : "missing",
      }));
    } catch (error) {
      console.error("Failed to add entry:", error);
      throw error;
    }
  };

  const handleGoBack = () => {
    navigate("/dashboard");
  };

  if (loading) {
    return (
      <Layout>
        <div className="flex items-center justify-center py-12">
          <div className="animate-pulse text-gray-500">
            Loading timesheet...
          </div>
        </div>
      </Layout>
    );
  }

  if (error) {
    return (
      <Layout>
        <div className="text-center py-12">
          <div className="text-red-600 mb-4">{error}</div>
          <Button onClick={handleGoBack}>Go Back to Dashboard</Button>
        </div>
      </Layout>
    );
  }

  const progressPercentage = Math.min(
    ((weekData?.totalHours || 0) / 40) * 100,
    100
  );
  const canEdit = weekData?.status !== "completed";

  return (
    <Layout>
      <div className="space-y-6 bg-white shadow-soft rounded-lg p-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex justify-between items-center w-full ">
            <div>
              <h1 className="text-2xl font-bold text-secondary-900">
                Week {weekData?.weekNumber} Timesheet
              </h1>
              <p className="text-secondary-600">{weekData?.dateRange}</p>
            </div>

            <div className="bg-white p-6 rounded-lg">
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-4">
                  <div className="text-right">
                    <div className="text-orange-500 font-semibold">
                      {weekData.totalHours || 0}/40 hrs
                    </div>
                    <div className="w-24 bg-gray-200 rounded-full h-1 mt-1">
                      <div
                        className="bg-orange-500 h-1 rounded-full"
                        style={{ width: `${progressPercentage}%` }}
                      ></div>
                    </div>
                  </div>
                  <div className="text-sm text-gray-600">100%</div>
                </div>
              </div>
            </div>
          </div>

          {!canEdit && (
            <div className="text-right">
              <div className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-success-100 text-success-800">
                <svg
                  className="w-4 h-4 mr-1"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    clipRule="evenodd"
                  />
                </svg>
                Completed
              </div>
            </div>
          )}
        </div>

        {/* Weekly View */}
        <WeeklyView
          weekData={weekData}
          entries={entries}
          loading={false}
          onAddEntry={handleAddEntry}
          showAddButton={canEdit}
        />
      </div>
    </Layout>
  );
}

export default TimesheetWeek;
