import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { updateEmployerProfile } from "../../store/slices/employerSlice";

export default function EmployerRegistrationForm({ onSuccess }) {
  const dispatch = useDispatch();
  const { loading, error } = useSelector((state) => state.employer);
  const { user } = useSelector((state) => state.auth);

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [company, setCompany] = useState("");
  const [phone, setPhone] = useState("");
  const [authorizedToPay, setAuthorizedToPay] = useState("Yes");
  const [department, setDepartment] = useState("Human Resources");

  const handleReset = () => {
    setFirstName("");
    setLastName("");
    setCompany("");
    setPhone("");
    setAuthorizedToPay("Yes");
    setDepartment("Human Resources");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const resultAction = await dispatch(
      updateEmployerProfile({
        firstName,
        lastName,
        company,
        phone,
        authorizedToPay,
        department,
      })
    );

    if (updateEmployerProfile.fulfilled.match(resultAction)) {
      onSuccess();
    }
  };

  return (
    <div className="w-full max-w-3xl rounded-xl border border-white/15 bg-gradient-to-br from-[#2B4375] via-[#47597E] to-[#747F95] p-8 shadow-2xl sm:p-10">
      <h1 className="text-center text-2xl font-bold text-white sm:text-3xl">
        Employer Registration
      </h1>

      {error && (
        <div className="mt-4 rounded-md border border-rose-400 bg-rose-500/20 px-4 py-2.5 text-sm text-rose-100">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="mt-7 space-y-5">
        {/* Name */}
        <div>
          <label className="mb-2 block text-sm font-medium text-white">
            Name
          </label>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <input
              type="text"
              required
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              placeholder="First Name"
              className="w-full rounded-md bg-[#3A3C40] px-4 py-3 text-sm text-white placeholder-slate-400 outline-none focus:ring-2 focus:ring-teal-400"
            />
            <input
              type="text"
              required
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              placeholder="Last Name"
              className="w-full rounded-md bg-[#3A3C40] px-4 py-3 text-sm text-white placeholder-slate-400 outline-none focus:ring-2 focus:ring-teal-400"
            />
          </div>
        </div>

        {/* Company */}
        <div>
          <label className="mb-2 block text-sm font-medium text-white">
            Company
          </label>
          <input
            type="text"
            required
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Enter Company Name"
            className="w-full rounded-md bg-[#3A3C40] px-4 py-3 text-sm text-white placeholder-slate-400 outline-none focus:ring-2 focus:ring-teal-400"
          />
        </div>

        {/* Email */}
        <div>
          <label className="mb-2 block text-sm font-medium text-white">
            Email
          </label>
          <input
            type="email"
            disabled
            value={user?.email || ""}
            className="w-full cursor-not-allowed rounded-md bg-[#2E3034] px-4 py-3 text-sm text-slate-300 outline-none"
          />
        </div>

        {/* Phone */}
        <div>
          <label className="mb-2 block text-sm font-medium text-white">
            Phone
          </label>
          <input
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="Enter Phone No."
            className="w-full rounded-md bg-[#3A3C40] px-4 py-3 text-sm text-white placeholder-slate-400 outline-none focus:ring-2 focus:ring-teal-400"
          />
        </div>

        {/* Are you Authorized to Pay ? */}
        <div>
          <label className="mb-2 block text-sm font-medium text-white">
            Are you Authorized to Pay ?
          </label>
          <div className="flex items-center gap-6 text-sm text-white">
            <label className="flex cursor-pointer items-center gap-2">
              <input
                type="radio"
                name="authorizedToPay"
                value="Yes"
                checked={authorizedToPay === "Yes"}
                onChange={(e) => setAuthorizedToPay(e.target.value)}
                className="accent-teal-400"
              />
              <span>Yes</span>
            </label>
            <label className="flex cursor-pointer items-center gap-2">
              <input
                type="radio"
                name="authorizedToPay"
                value="No"
                checked={authorizedToPay === "No"}
                onChange={(e) => setAuthorizedToPay(e.target.value)}
                className="accent-teal-400"
              />
              <span>No</span>
            </label>
          </div>
        </div>

        {/* Department */}
        <div>
          <label className="mb-2 block text-sm font-medium text-white">
            Department
          </label>
          <select
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
            className="w-full rounded-md bg-[#3A3C40] px-4 py-3 text-sm text-white outline-none focus:ring-2 focus:ring-teal-400"
          >
            <option value="Human Resources">Human Resources</option>
            <option value="Talent Acquisition">Talent Acquisition</option>
            <option value="Engineering">Engineering</option>
            <option value="Operations">Operations</option>
          </select>
        </div>

        {/* Submit & Reset */}
        <div className="flex items-center justify-center gap-4 pt-3">
          <button
            type="submit"
            disabled={loading}
            className="cursor-pointer rounded-md bg-gradient-to-r from-[#45C4B0] to-[#3B9A9C] px-9 py-2.5 text-sm font-semibold text-white shadow-md transition hover:brightness-110 disabled:opacity-60"
          >
            {loading ? "Saving..." : "Submit"}
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="cursor-pointer rounded-md bg-[#3A3C40] px-9 py-2.5 text-sm font-semibold text-white transition hover:bg-[#4b4e54]"
          >
            Reset
          </button>
        </div>
      </form>
    </div>
  );
}