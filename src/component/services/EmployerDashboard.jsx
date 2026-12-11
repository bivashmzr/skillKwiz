import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  SquarePen,
  Upload,
  Search,
  MapPin,
  X,
  LogOut,
  CheckCircle2,
} from "lucide-react";
import {
  updateEmployerProfile,
  createAssessmentRequest,
  fetchCandidates,
  fetchCandidateReport,
  clearEmployerMessages,
  clearSelectedReport,
} from "../../store/slices/employerSlice";
import { logoutUser } from "../../store/slices/authSlice";

export default function EmployerDashboard() {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const {
    candidates,
    selectedReport,
    loading,
    reportLoading,
    error,
    successMessage,
  } = useSelector((state) => state.employer);

  const [activeTab, setActiveTab] = useState("profile"); // "profile" | "request" | "candidates"

  // Profile Edit State
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [profileForm, setProfileForm] = useState({
    name: user?.name || "",
    company: user?.company || "",
    department: user?.department || "Human Resources",
    phone: user?.phone || "",
  });

  // Assessment Request State
  const [reqForm, setReqForm] = useState({
    firstName: "",
    lastName: "",
    candidateEmail: "",
    candidatePhone: "",
    candidateIdType: "PAN Card",
    jobFamily: "Software Engineering",
    skillsFamily: "Full Stack Development",
    skills: ["C++", "Python"],
    skillInput: "",
    department: "HR",
    subUnit: "Talent Acquisition",
    costCode: "TA-BU1",
    paymentCard: "ICIC Card",
  });

  // Candidate List Filter State
  const [filters, setFilters] = useState({
    search: "",
    location: "",
    jobFamily: "",
    gender: [],
    skills: [],
  });

  const handleTabChange = (tab) => {
    dispatch(clearEmployerMessages());
    setActiveTab(tab);
    if (tab === "candidates") {
      dispatch(fetchCandidates(filters));
    }
  };

  const handleToggleEditProfile = () => {
    if (!isEditingProfile) {
      setProfileForm({
        name: user?.name || "",
        company: user?.company || "",
        department: user?.department || "Human Resources",
        phone: user?.phone || "",
      });
    }
    setIsEditingProfile((prev) => !prev);
  };

  // Save Profile Changes
  const handleProfileSave = async (e) => {
    e.preventDefault();
    const res = await dispatch(updateEmployerProfile(profileForm));
    if (updateEmployerProfile.fulfilled.match(res)) {
      setIsEditingProfile(false);
    }
  };

  // Add/Remove Skill Pill in Assessment Request
  const handleAddSkill = (e) => {
    if (e.key === "Enter" && reqForm.skillInput.trim()) {
      e.preventDefault();
      if (!reqForm.skills.includes(reqForm.skillInput.trim())) {
        setReqForm((prev) => ({
          ...prev,
          skills: [...prev.skills, prev.skillInput.trim()],
          skillInput: "",
        }));
      }
    }
  };

  const handleRemoveSkill = (skillToRemove) => {
    setReqForm((prev) => ({
      ...prev,
      skills: prev.skills.filter((s) => s !== skillToRemove),
    }));
  };

  // Submit Assessment Request
  const handleAssessmentSubmit = async (e) => {
    e.preventDefault();
    await dispatch(createAssessmentRequest(reqForm));
  };

  // Candidate List Filter Handlers
  const toggleArrayFilter = (key, value) => {
    setFilters((prev) => {
      const exists = prev[key].includes(value);
      const updated = exists
        ? prev[key].filter((item) => item !== value)
        : [...prev[key], value];
      const nextFilters = { ...prev, [key]: updated };
      dispatch(fetchCandidates(nextFilters));
      return nextFilters;
    });
  };

  const handleSearchCandidates = (e) => {
    e.preventDefault();
    dispatch(fetchCandidates(filters));
  };

  const handleClearFilters = () => {
    const reset = {
      search: "",
      location: "",
      jobFamily: "",
      gender: [],
      skills: [],
    };
    setFilters(reset);
    dispatch(fetchCandidates(reset));
  };

  return (
    <div className="w-full max-w-5xl">
      {/* Top Bar with Logout */}
      <div className="mb-4 flex items-center justify-between">
        <span className="text-sm text-slate-300">
          Signed in as <strong className="text-white">{user?.email}</strong>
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

      {/* 3-Tab Top Navigation Bar */}
      <div className="grid grid-cols-3 overflow-hidden rounded-t-xl bg-[#BFC3CC] text-sm font-semibold">
        <button
          type="button"
          onClick={() => handleTabChange("profile")}
          className={`cursor-pointer py-3.5 text-center transition ${
            activeTab === "profile"
              ? "rounded-tr-xl bg-[#1E467A] text-white"
              : "text-white hover:bg-slate-400/50"
          }`}
        >
          Profile
        </button>
        <button
          type="button"
          onClick={() => handleTabChange("request")}
          className={`cursor-pointer py-3.5 text-center transition ${
            activeTab === "request"
              ? "rounded-t-xl bg-[#1E467A] text-white"
              : "text-white hover:bg-slate-400/50"
          }`}
        >
          Assessment Request
        </button>
        <button
          type="button"
          onClick={() => handleTabChange("candidates")}
          className={`cursor-pointer py-3.5 text-center transition ${
            activeTab === "candidates"
              ? "rounded-tl-xl bg-[#1E467A] text-white"
              : "text-white hover:bg-slate-400/50"
          }`}
        >
          Candidate List
        </button>
      </div>

      {/* Status Alerts */}
      {successMessage && (
        <div className="mt-4 flex items-center gap-2 rounded-md border border-emerald-400/40 bg-emerald-500/20 px-4 py-3 text-sm text-emerald-100">
          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-300" />
          <span>{successMessage}</span>
        </div>
      )}
      {error && (
        <div className="mt-4 rounded-md border border-rose-400/40 bg-rose-500/20 px-4 py-3 text-sm text-rose-100">
          {error}
        </div>
      )}

      {/* =========================================================
          TAB 1: EMPLOYER PROFILE
         ========================================================= */}
      {activeTab === "profile" && (
        <div className="mt-4 rounded-xl bg-gradient-to-br from-[#2B4375] via-[#47597E] to-[#747F95] p-6 shadow-2xl sm:p-8">
          <div className="relative rounded-xl border border-white/15 bg-white/10 p-6 sm:p-8">
            <button
              type="button"
              onClick={handleToggleEditProfile}
              aria-label="Edit Profile"
              className="absolute top-5 right-5 cursor-pointer rounded-lg p-2 text-white/90 transition hover:bg-white/15"
            >
              <SquarePen className="h-5 w-5" />
            </button>

            {!isEditingProfile ? (
              <div className="flex flex-col items-center gap-6 sm:flex-row">
                <div className="flex h-28 w-28 shrink-0 items-center justify-center overflow-hidden rounded-full border-4 border-white/30 bg-[#1E467A] text-3xl font-bold text-white shadow-md">
                  {user?.profileImage?.url ? (
                    <img
                      src={user.profileImage.url}
                      alt={user.name}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    (user?.name?.[0] || "E").toUpperCase()
                  )}
                </div>

                <div className="text-center sm:text-left">
                  <h2 className="text-2xl font-bold text-white sm:text-3xl">
                    {user?.name || "Employer Name"}
                  </h2>
                  <p className="mt-1 text-lg text-slate-200">
                    {user?.company || "Company Name"}
                  </p>
                  <p className="mt-3 text-sm text-slate-100">
                    <span className="font-semibold">Department :</span>{" "}
                    {user?.department || "Human Resources"}
                  </p>
                  <p className="mt-1 text-sm text-slate-100">
                    <span className="font-semibold">Contact No :</span>{" "}
                    {user?.phone || "Not provided"}
                  </p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleProfileSave} className="space-y-4">
                <h3 className="text-lg font-bold text-white">Edit Profile</h3>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <input
                    type="text"
                    value={profileForm.name}
                    onChange={(e) =>
                      setProfileForm({ ...profileForm, name: e.target.value })
                    }
                    placeholder="Full Name"
                    className="rounded-md bg-[#3A3C40] px-4 py-2.5 text-sm text-white outline-none"
                  />
                  <input
                    type="text"
                    value={profileForm.company}
                    onChange={(e) =>
                      setProfileForm({
                        ...profileForm,
                        company: e.target.value,
                      })
                    }
                    placeholder="Company"
                    className="rounded-md bg-[#3A3C40] px-4 py-2.5 text-sm text-white outline-none"
                  />
                  <input
                    type="text"
                    value={profileForm.department}
                    onChange={(e) =>
                      setProfileForm({
                        ...profileForm,
                        department: e.target.value,
                      })
                    }
                    placeholder="Department"
                    className="rounded-md bg-[#3A3C40] px-4 py-2.5 text-sm text-white outline-none"
                  />
                  <input
                    type="text"
                    value={profileForm.phone}
                    onChange={(e) =>
                      setProfileForm({ ...profileForm, phone: e.target.value })
                    }
                    placeholder="Contact Number"
                    className="rounded-md bg-[#3A3C40] px-4 py-2.5 text-sm text-white outline-none"
                  />
                </div>
                <div className="flex gap-3">
                  <button
                    type="submit"
                    disabled={loading}
                    className="cursor-pointer rounded-md bg-gradient-to-r from-[#45C4B0] to-[#3B9A9C] px-6 py-2 text-sm font-semibold text-white"
                  >
                    {loading ? "Saving..." : "Save Changes"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsEditingProfile(false)}
                    className="cursor-pointer rounded-md bg-[#3A3C40] px-6 py-2 text-sm text-white"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* =========================================================
          TAB 2: EMPLOYER SKILL ASSESSMENT REQUEST
         ========================================================= */}
      {activeTab === "request" && (
        <div className="mt-4 rounded-xl bg-gradient-to-br from-[#2B4375] via-[#47597E] to-[#747F95] p-6 shadow-2xl sm:p-10">
          <h2 className="text-center text-2xl font-bold text-white sm:text-3xl">
            Employer Skill Assessment Request
          </h2>

          <form onSubmit={handleAssessmentSubmit} className="mt-7 space-y-5">
            {/* Candidate Name */}
            <div>
              <label className="mb-2 block text-sm font-medium text-white">
                Candidate Name
              </label>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <input
                  type="text"
                  required
                  value={reqForm.firstName}
                  onChange={(e) =>
                    setReqForm({ ...reqForm, firstName: e.target.value })
                  }
                  placeholder="First Name"
                  className="rounded-md bg-[#3A3C40] px-4 py-3 text-sm text-white placeholder-slate-400 outline-none"
                />
                <input
                  type="text"
                  required
                  value={reqForm.lastName}
                  onChange={(e) =>
                    setReqForm({ ...reqForm, lastName: e.target.value })
                  }
                  placeholder="Last Name"
                  className="rounded-md bg-[#3A3C40] px-4 py-3 text-sm text-white placeholder-slate-400 outline-none"
                />
              </div>
            </div>

            {/* Candidate Email */}
            <div>
              <label className="mb-2 block text-sm font-medium text-white">
                Candidate Email
              </label>
              <input
                type="email"
                required
                value={reqForm.candidateEmail}
                onChange={(e) =>
                  setReqForm({ ...reqForm, candidateEmail: e.target.value })
                }
                placeholder="Enter Candidate Email (must match employee account)"
                className="w-full rounded-md bg-[#3A3C40] px-4 py-3 text-sm text-white placeholder-slate-400 outline-none"
              />
            </div>

            {/* Candidate Phone */}
            <div>
              <label className="mb-2 block text-sm font-medium text-white">
                Candidate Phone
              </label>
              <input
                type="tel"
                required
                value={reqForm.candidatePhone}
                onChange={(e) =>
                  setReqForm({ ...reqForm, candidatePhone: e.target.value })
                }
                placeholder="Enter Phone No."
                className="w-full rounded-md bg-[#3A3C40] px-4 py-3 text-sm text-white placeholder-slate-400 outline-none"
              />
            </div>

            {/* Candidate ID & Upload Resume */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-medium text-white">
                  Candidate ID
                </label>
                <select
                  value={reqForm.candidateIdType}
                  onChange={(e) =>
                    setReqForm({ ...reqForm, candidateIdType: e.target.value })
                  }
                  className="w-full rounded-md bg-[#3A3C40] px-4 py-3 text-sm text-white outline-none"
                >
                  <option value="PAN Card">PAN Card</option>
                  <option value="Aadhaar Card">Aadhaar Card</option>
                  <option value="Passport">Passport</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-white">
                  Upload Resume <span className="text-rose-400">*</span>
                </label>
                <label className="flex w-full cursor-pointer items-center gap-2 rounded-md bg-[#3A3C40] px-4 py-3 text-sm text-slate-300">
                  <Upload className="h-4 w-4 text-white" />
                  <span>Upload your Resume</span>
                  <input type="file" className="hidden" />
                </label>
              </div>
            </div>

            {/* Skills Section */}
            <div>
              <label className="mb-2 block text-sm font-medium text-white">
                Skills
              </label>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <select
                  value={reqForm.jobFamily}
                  onChange={(e) =>
                    setReqForm({ ...reqForm, jobFamily: e.target.value })
                  }
                  className="rounded-md bg-[#3A3C40] px-4 py-3 text-sm text-white outline-none"
                >
                  <option value="Software Engineering">
                    Software Engineering
                  </option>
                  <option value="Data & Analytics">Data &amp; Analytics</option>
                  <option value="Cloud & DevOps">Cloud &amp; DevOps</option>
                </select>

                <select
                  value={reqForm.skillsFamily}
                  onChange={(e) =>
                    setReqForm({ ...reqForm, skillsFamily: e.target.value })
                  }
                  className="rounded-md bg-[#3A3C40] px-4 py-3 text-sm text-white outline-none"
                >
                  <option value="Full Stack Development">
                    Full Stack Development
                  </option>
                  <option value="Backend Systems">Backend Systems</option>
                  <option value="Frontend UI">Frontend UI</option>
                </select>
              </div>

              {/* Skill Tags Container */}
              <div className="mt-3 flex flex-wrap items-center gap-2 rounded-md bg-[#3A3C40] p-3">
                {reqForm.skills.map((skill) => (
                  <span
                    key={skill}
                    className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-semibold text-slate-800"
                  >
                    {skill}
                    <button
                      type="button"
                      onClick={() => handleRemoveSkill(skill)}
                      className="cursor-pointer text-slate-500 hover:text-rose-600"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </span>
                ))}
                <input
                  type="text"
                  value={reqForm.skillInput}
                  onChange={(e) =>
                    setReqForm({ ...reqForm, skillInput: e.target.value })
                  }
                  onKeyDown={handleAddSkill}
                  placeholder="Type skill & press Enter..."
                  className="min-w-[160px] flex-1 bg-transparent text-xs text-white placeholder-slate-400 outline-none"
                />
              </div>
            </div>

            {/* Cost Unit */}
            <div>
              <label className="mb-2 block text-sm font-medium text-white">
                Cost Unit
              </label>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <select
                  value={reqForm.department}
                  onChange={(e) =>
                    setReqForm({ ...reqForm, department: e.target.value })
                  }
                  className="rounded-md bg-[#3A3C40] px-4 py-3 text-sm text-white outline-none"
                >
                  <option value="HR">HR</option>
                  <option value="Engineering">Engineering</option>
                </select>
                <select
                  value={reqForm.subUnit}
                  onChange={(e) =>
                    setReqForm({ ...reqForm, subUnit: e.target.value })
                  }
                  className="rounded-md bg-[#3A3C40] px-4 py-3 text-sm text-white outline-none"
                >
                  <option value="Talent Acquisition">Talent Acquisition</option>
                  <option value="Campus Hiring">Campus Hiring</option>
                </select>
              </div>
              <select
                value={reqForm.costCode}
                onChange={(e) =>
                  setReqForm({ ...reqForm, costCode: e.target.value })
                }
                className="mt-3 w-full rounded-md bg-[#3A3C40] px-4 py-3 text-sm text-white outline-none"
              >
                <option value="TA-BU1">TA-BU1</option>
                <option value="TA-BU2">TA-BU2</option>
              </select>
            </div>

            {/* Credit Cards */}
            <div>
              <label className="mb-2 block text-sm font-medium text-white">
                Credit Cards
              </label>
              <select
                value={reqForm.paymentCard}
                onChange={(e) =>
                  setReqForm({ ...reqForm, paymentCard: e.target.value })
                }
                className="w-full rounded-md bg-[#3A3C40] px-4 py-3 text-sm text-white outline-none"
              >
                <option value="ICIC Card">ICIC Card</option>
                <option value="HDFC Corporate Card">HDFC Corporate Card</option>
                <option value="Amex Business Card">Amex Business Card</option>
              </select>
            </div>

            <p className="text-center text-xs text-slate-200">
              I authorize Delos Infosystems Private Limited to debit the credit
              card account stated above for US $40 as payment for conducting the
              skill assessment of specified job candidate.
            </p>

            <div className="flex justify-center pt-2">
              <button
                type="submit"
                disabled={loading}
                className="cursor-pointer rounded-md bg-gradient-to-r from-[#45C4B0] to-[#3B9A9C] px-12 py-3 text-sm font-semibold text-white shadow-lg transition hover:brightness-110"
              >
                {loading ? "Submitting..." : "Submit"}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* =========================================================
          TAB 3: CANDIDATE LIST + FILTERS + VIEW REPORT
         ========================================================= */}
      {activeTab === "candidates" && (
        <div className="mt-4 rounded-xl bg-gradient-to-br from-[#2B4375] via-[#47597E] to-[#747F95] p-6 shadow-2xl">
          {/* Top Search Bar */}
          <form
            onSubmit={handleSearchCandidates}
            className="grid grid-cols-1 items-center gap-3 rounded-2xl bg-[#101C36] p-3 md:grid-cols-12"
          >
            <div className="flex items-center gap-2 border-b border-white/10 px-3 py-2 md:col-span-4 md:border-r md:border-b-0">
              <Search className="h-4 w-4 text-slate-400" />
              <input
                type="text"
                value={filters.search}
                onChange={(e) =>
                  setFilters({ ...filters, search: e.target.value })
                }
                placeholder="Candidate Email ID / Phone"
                className="w-full bg-transparent text-xs text-white placeholder-slate-400 outline-none"
              />
            </div>

            <div className="flex items-center gap-2 border-b border-white/10 px-3 py-2 md:col-span-3 md:border-r md:border-b-0">
              <MapPin className="h-4 w-4 text-slate-400" />
              <input
                type="text"
                value={filters.location}
                onChange={(e) =>
                  setFilters({ ...filters, location: e.target.value })
                }
                placeholder="Location"
                className="w-full bg-transparent text-xs text-white placeholder-slate-400 outline-none"
              />
            </div>

            <div className="px-3 py-2 md:col-span-3">
              <select
                value={filters.jobFamily}
                onChange={(e) =>
                  setFilters({ ...filters, jobFamily: e.target.value })
                }
                className="w-full bg-transparent text-xs text-white outline-none"
              >
                <option value="" className="bg-[#101C36]">
                  Job Family
                </option>
                <option value="Software Engineering" className="bg-[#101C36]">
                  Software Engineering
                </option>
                <option value="Data & Analytics" className="bg-[#101C36]">
                  Data &amp; Analytics
                </option>
              </select>
            </div>

            <div className="flex items-center justify-end gap-3 px-2 md:col-span-2">
              <button
                type="button"
                onClick={handleClearFilters}
                className="cursor-pointer text-xs font-medium text-slate-300 hover:text-white"
              >
                Clear
              </button>
              <button
                type="submit"
                className="cursor-pointer rounded-full bg-[#13C2D9] px-5 py-2 text-xs font-semibold text-white transition hover:brightness-110"
              >
                Search
              </button>
            </div>
          </form>

          {/* Filter Sidebar + Candidate Cards */}
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-12">
            {/* Left Filter Sidebar */}
            <aside className="rounded-xl bg-[#4763A4] p-5 text-white md:col-span-3">
              <h3 className="border-b border-white/20 pb-3 text-base font-bold">
                Filter
              </h3>

              {/* Gender Checkboxes */}
              <div className="mt-4 border-b border-white/20 pb-4">
                <p className="mb-2.5 text-sm font-semibold">Gender</p>
                {["Male", "Female"].map((g) => (
                  <label
                    key={g}
                    className="mb-2 flex cursor-pointer items-center gap-2 text-xs"
                  >
                    <input
                      type="checkbox"
                      checked={filters.gender.includes(g)}
                      onChange={() => toggleArrayFilter("gender", g)}
                      className="accent-sky-400"
                    />
                    <span>{g}</span>
                  </label>
                ))}
              </div>

              {/* Skills Checkboxes */}
              <div className="mt-4">
                <p className="mb-2.5 text-sm font-semibold">Skills</p>
                {["C#", "Java", "SQL", "Python"].map((skill) => (
                  <label
                    key={skill}
                    className="mb-2 flex cursor-pointer items-center gap-2 text-xs"
                  >
                    <input
                      type="checkbox"
                      checked={filters.skills.includes(skill)}
                      onChange={() => toggleArrayFilter("skills", skill)}
                      className="accent-sky-400"
                    />
                    <span>{skill}</span>
                  </label>
                ))}
              </div>
            </aside>

            {/* Right Candidate Cards List */}
            <div className="space-y-4 md:col-span-9">
              {loading ? (
                <p className="py-10 text-center text-sm text-slate-200">
                  Loading candidates...
                </p>
              ) : candidates.length === 0 ? (
                <div className="rounded-xl bg-[#4763A4]/80 p-8 text-center text-sm text-slate-200">
                  No candidates found matching your filters.
                </div>
              ) : (
                candidates.map((cand, index) => {
                  const badgeColors = [
                    "bg-emerald-600",
                    "bg-amber-600",
                    "bg-teal-600",
                    "bg-blue-700",
                  ];
                  return (
                    <div
                      key={cand._id}
                      className="flex flex-col items-start justify-between gap-4 rounded-xl bg-[#4763A4] p-5 shadow-md sm:flex-row sm:items-center"
                    >
                      <div className="flex items-center gap-4">
                        <div
                          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-lg font-bold text-white ${
                            badgeColors[index % badgeColors.length]
                          }`}
                        >
                          {(cand.name?.[0] || "C").toUpperCase()}
                        </div>

                        <div>
                          <h4 className="text-base font-bold text-white">
                            {cand.name || cand.email}
                          </h4>
                          <p className="text-xs text-slate-200">SkillKwiz</p>
                          <p className="mt-1 text-xs text-slate-100">
                            Skills:{" "}
                            {cand.skills?.length
                              ? cand.skills.join(", ")
                              : "C#, Java, SQL"}{" "}
                            | Percentile Score: {cand.percentileScore || 85} |{" "}
                            {cand.location || "Bangalore"}
                          </p>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => dispatch(fetchCandidateReport(cand._id))}
                        className="cursor-pointer rounded-md bg-[#13C2D9] px-5 py-2 text-xs font-semibold text-white shadow transition hover:brightness-110"
                      >
                        View Report
                      </button>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      )}

      {/* =========================================================
          CANDIDATE REPORT MODAL
         ========================================================= */}
      {(reportLoading || selectedReport) && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4">
          <div className="w-full max-w-lg rounded-xl border border-white/15 bg-[#16274C] p-6 text-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/15 pb-3">
              <h3 className="text-lg font-bold">Candidate Skill Report</h3>
              <button
                type="button"
                onClick={() => dispatch(clearSelectedReport())}
                className="cursor-pointer text-slate-300 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {reportLoading ? (
              <p className="py-8 text-center text-sm">Loading report...</p>
            ) : (
              <div className="mt-4 space-y-3 text-sm">
                <p>
                  <strong>Name:</strong> {selectedReport.candidate?.name}
                </p>
                <p>
                  <strong>Email:</strong> {selectedReport.candidate?.email}
                </p>
                <p>
                  <strong>Location:</strong>{" "}
                  {selectedReport.candidate?.location || "Bangalore"}
                </p>
                <p>
                  <strong>Percentile Score:</strong>{" "}
                  {selectedReport.candidate?.percentileScore || 85}%
                </p>
                <div className="pt-2">
                  <p className="font-semibold">Authorized Assessments:</p>
                  {selectedReport.assessments?.length === 0 ? (
                    <p className="text-xs text-slate-300">
                      No assessment requests recorded yet.
                    </p>
                  ) : (
                    <ul className="mt-2 space-y-2">
                      {selectedReport.assessments.map((item) => (
                        <li
                          key={item._id}
                          className="rounded-md bg-white/10 p-3 text-xs"
                        >
                          <span className="font-bold">{item.companyName}</span>{" "}
                          — Skills: {item.skills?.join(", ")} ({item.status})
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}