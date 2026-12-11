import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Info, LogOut, CheckCircle2, CalendarClock } from "lucide-react";
import {
  fetchAuthorizations,
  scheduleAssessment,
  fetchBookings,
} from "../../store/slices/employeeSlice";
import { logoutUser } from "../../store/slices/authSlice";

export default function ScheduleAssessmentView() {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { authorizations, bookings, loading, error, successMessage } =
    useSelector((state) => state.employee);

  const [selectedAuthId, setSelectedAuthId] = useState("");
  const [country, setCountry] = useState("India");
  const [zipCode, setZipCode] = useState("110002");
  const [primaryCentre, setPrimaryCentre] = useState("Centre 1");
  const [secondaryCentre, setSecondaryCentre] = useState("Centre 2");
  const [scheduledDate, setScheduledDate] = useState("");
  const [scheduledTime, setScheduledTime] = useState("10:30");

  useEffect(() => {
    dispatch(fetchAuthorizations());
    dispatch(fetchBookings());
  }, [dispatch]);

  // Derive active ID directly (defaults to the first authorization without needing useEffect)
  const activeAuthId = selectedAuthId || authorizations[0]?._id || "";
  const selectedAuth = authorizations.find((a) => a._id === activeAuthId);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedAuth) return;

    await dispatch(
      scheduleAssessment({
        assessmentRequestId: selectedAuth._id,
        employerName: selectedAuth.companyName,
        country,
        zipCode,
        primaryCentre,
        secondaryCentre,
        scheduledDate,
        scheduledTime,
      })
    );
  };

  return (
    <div className="w-full max-w-4xl">
      {/* Top Bar with Logout */}
      <div className="mb-4 flex items-center justify-between">
        <span className="text-sm text-slate-300">
          Welcome,{" "}
          <strong className="text-white">{user?.name || user?.email}</strong>
        </span>
        <button
          type="button"
          onClick={() => dispatch(logoutUser())}
          className="flex cursor-pointer items-center gap-1.5 rounded-md bg-white/10 px-3.5 py-1.5 text-xs font-medium text-white transition hover:bg-rose-500/80"
        >
          <LogOut className="h-3.5 w-3.5" />
          <span>Logout</span>
        </button>
      </div>

      {/* Main Schedule Assessment Card */}
      <div className="rounded-xl border border-white/15 bg-gradient-to-br from-[#2B4375] via-[#47597E] to-[#747F95] p-8 shadow-2xl sm:p-10">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-white sm:text-3xl">
            Schedule Assessment
          </h1>
          <p className="mt-1.5 text-sm text-slate-200">
            Register for your preferred skill assessment slot
          </p>
          <p className="mx-auto mt-4 max-w-2xl text-xs leading-relaxed text-slate-100 sm:text-sm">
            Great!! multiple employers have authorised you to take a skill
            assessment with SkillKwizz. Choose one. You can revisit this page to
            schedule for others
          </p>
        </div>

        {/* Authorizing Employers Pills */}
        {authorizations.length === 0 ? (
          <div className="mt-6 rounded-lg border border-amber-400/30 bg-amber-500/15 p-4 text-center text-sm text-amber-100">
            No employer authorizations found yet for{" "}
            <strong>{user?.email}</strong>. Ask an employer to submit an
            Assessment Request for your email.
          </div>
        ) : (
          <>
            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {authorizations.map((authItem) => {
                const isSelected = authItem._id === activeAuthId;
                return (
                  <button
                    key={authItem._id}
                    type="button"
                    onClick={() => setSelectedAuthId(authItem._id)}
                    className={`flex cursor-pointer items-center justify-center gap-2.5 rounded-md border px-4 py-3 text-sm font-medium transition ${
                      isSelected
                        ? "border-emerald-400 bg-[#2E333B] text-white shadow-md"
                        : "border-transparent bg-[#3A3C40] text-slate-200 hover:bg-[#46494f]"
                    }`}
                  >
                    <span
                      className={`h-3 w-3 rounded-full ${
                        isSelected ? "bg-emerald-400" : "bg-slate-400"
                      }`}
                    />
                    <span>{authItem.companyName}</span>
                  </button>
                );
              })}
            </div>

            {/* Info Banner for Selected Employer's Authorized Skills */}
            {selectedAuth && (
              <div className="mt-5 flex items-center gap-3 rounded-md bg-[#335C9E] px-4 py-3 text-xs text-white shadow sm:text-sm">
                <Info className="h-4 w-4 shrink-0" />
                <span>
                  {selectedAuth.companyName} has authorized you to take an
                  assessment for{" "}
                  <strong>{selectedAuth.skills?.join(", ")}</strong>.
                </span>
              </div>
            )}
          </>
        )}

        {successMessage && (
          <div className="mt-5 flex items-center gap-2 rounded-md border border-emerald-400/40 bg-emerald-500/20 px-4 py-3 text-sm text-emerald-100">
            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-300" />
            <span>{successMessage}</span>
          </div>
        )}
        {error && (
          <div className="mt-5 rounded-md border border-rose-400/40 bg-rose-500/20 px-4 py-3 text-sm text-rose-100">
            {error}
          </div>
        )}

        {/* Slot Selection Form */}
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-white sm:text-sm">
              Select Country
            </label>
            <select
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              className="w-full rounded-md bg-[#3A3C40] px-4 py-3 text-sm text-white outline-none"
            >
              <option value="India">India</option>
              <option value="United States">United States</option>
              <option value="United Kingdom">United Kingdom</option>
            </select>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-white sm:text-sm">
              Select Zip Code
            </label>
            <select
              value={zipCode}
              onChange={(e) => setZipCode(e.target.value)}
              className="w-full rounded-md bg-[#3A3C40] px-4 py-3 text-sm text-white outline-none"
            >
              <option value="110002">110002</option>
              <option value="560001">560001</option>
              <option value="400001">400001</option>
            </select>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-white sm:text-sm">
              Select Primary Testing Centre
            </label>
            <select
              value={primaryCentre}
              onChange={(e) => setPrimaryCentre(e.target.value)}
              className="w-full rounded-md bg-[#3A3C40] px-4 py-3 text-sm text-white outline-none"
            >
              <option value="Centre 1">Centre 1</option>
              <option value="Centre 2">Centre 2</option>
              <option value="Centre 3">Centre 3</option>
            </select>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-white sm:text-sm">
              Select Backup Testing Centre
            </label>
            <select
              value={secondaryCentre}
              onChange={(e) => setSecondaryCentre(e.target.value)}
              className="w-full rounded-md bg-[#3A3C40] px-4 py-3 text-sm text-white outline-none"
            >
              <option value="Centre 2">Centre 2</option>
              <option value="Centre 3">Centre 3</option>
              <option value="Centre 4">Centre 4</option>
            </select>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-medium text-white sm:text-sm">
                Select a Date
              </label>
              <input
                type="date"
                required
                value={scheduledDate}
                onChange={(e) => setScheduledDate(e.target.value)}
                className="w-full rounded-md bg-[#3A3C40] px-4 py-3 text-sm text-white outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-white sm:text-sm">
                Select Time
              </label>
              <input
                type="time"
                required
                value={scheduledTime}
                onChange={(e) => setScheduledTime(e.target.value)}
                className="w-full rounded-md bg-[#3A3C40] px-4 py-3 text-sm text-white outline-none"
              />
            </div>
          </div>

          <div className="flex justify-center pt-4">
            <button
              type="submit"
              disabled={loading || !selectedAuth}
              className="cursor-pointer rounded-md bg-gradient-to-r from-[#45C4B0] to-[#3B9A9C] px-12 py-3 text-sm font-semibold text-white shadow-lg transition hover:brightness-110 disabled:opacity-50"
            >
              {loading ? "Scheduling..." : "Submit"}
            </button>
          </div>
        </form>
      </div>

      {/* Scheduled Bookings History */}
      {bookings.length > 0 && (
        <div className="mt-6 rounded-xl border border-white/10 bg-white/5 p-6 text-white">
          <h3 className="flex items-center gap-2 text-base font-bold">
            <CalendarClock className="h-5 w-5 text-teal-400" />
            <span>Your Scheduled Assessments</span>
          </h3>
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {bookings.map((b) => (
              <div
                key={b._id}
                className="rounded-lg border border-white/10 bg-[#132244] p-4 text-xs"
              >
                <p className="text-sm font-bold text-teal-300">
                  {b.employerName}
                </p>
                <p className="mt-1 text-slate-200">
                  Centre: {b.primaryCentre} ({b.country} - {b.zipCode})
                </p>
                <p className="mt-1 text-slate-300">
                  Slot: {b.scheduledDate} at {b.scheduledTime}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}