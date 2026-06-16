import React, { useState, useEffect } from "react";
import api from "../../services/api";

const StudentList = () => {
  const [students, setStudents] = useState([]);
  const [availableUsers, setAvailableUsers] = useState([]); // ◄── ថែមនេះសម្រាប់ទុកបញ្ជីឈ្មោះ Users ទំនេរ
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // States សម្រាប់គ្រប់គ្រងការបង្កើតសិស្សថ្មី
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [submitLoading, setSubmitLoading] = useState(false);
  const [formData, setFormData] = useState({
    user_id: "",
    medical_certificate_class: "Class 1",
    medical_expiry: "",
    spl_number: "",
    total_flight_hours: "0.00",
  });

  useEffect(() => {
    fetchStudents();
    fetchAvailableUsers(); // ◄── រត់ទាញយកបញ្ជីឈ្មោះ User ពេលដំបូង
  }, []);

  const fetchStudents = async () => {
    try {
      setLoading(true);
      const response = await api.get("v1/academic/students");
      setStudents(response.data.data);
      setLoading(false);
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to load student ecosystem data.",
      );
      setLoading(false);
    }
  };

  // មុខងារទាញយក Users ដែលមិនទាន់មានគណនី Student (ការពារការវាយលេខ ID ខុស)
  const fetchAvailableUsers = async () => {
    try {
      // ប្រសិនបើមិនទាន់មាន API នេះ Chapsometh អាចដកចេញសិនបាន ប៉ុន្តែវាល្អសម្រាប់ទប់ស្កាត់ Error
      const response = await api.get("v1/academic/available-users");
      setAvailableUsers(response.data.data || []);
    } catch (err) {
      console.log(
        "Available users endpoint not ready yet, fallback to direct ID entry.",
      );
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setSubmitLoading(true);
      const response = await api.post("v1/academic/students", formData);

      if (response.data.success) {
        setStudents([...students, response.data.data]);
        setIsModalOpen(false);
        // Reset Form
        setFormData({
          user_id: "",
          medical_certificate_class: "Class 1",
          medical_expiry: "",
          spl_number: "",
          total_flight_hours: "0.00",
        });
        fetchAvailableUsers(); // ទាញយកឈ្មោះដែលនៅសល់ឡើងវិញ
      }
      setSubmitLoading(false);
    } catch (err) {
      // ចាប់យកសារ Error ជាក់លាក់ពី MySQL Backend មកបង្ហាញចំៗ
      const backendError = err.response?.data?.error;
      const backendMessage = err.response?.data?.message;

      if (backendError) {
        alert(`MySQL System Error: ${backendError}`);
      } else {
        alert(backendMessage || "Terminal Error: Failed to register student.");
      }
      setSubmitLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-amber-500"></div>
        <span className="ml-3 text-slate-400">Loading Terminal Records...</span>
      </div>
    );
  }

  return (
    <div className="p-6 bg-slate-900 rounded-xl border border-slate-800 text-slate-100 relative">
      {error && (
        <div className="mb-4 p-4 bg-red-900/50 border border-red-500 rounded-lg text-red-200 text-sm">
          {error}
        </div>
      )}

      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-xl font-bold text-amber-500">
            Civil Aviation Academy Students
          </h2>
          <p className="text-sm text-slate-400">
            Ecosystem Management & Student Roster
          </p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="px-4 py-2 bg-amber-500 hover:bg-amber-600 text-slate-950 font-semibold rounded-lg text-sm transition-colors"
        >
          + Register New Student
        </button>
      </div>

      <div className="overflow-x-auto rounded-lg border border-slate-800">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-800/50 border-b border-slate-800 text-slate-300 text-sm font-semibold">
              <th className="p-4">Student ID</th>
              <th className="p-4">Full Name (User Account)</th>
              <th className="p-4">Medical Class</th>
              <th className="p-4">Medical Expiry</th>
              <th className="p-4">SPL Number</th>
              <th className="p-4">Flight Hours</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/50 text-sm text-slate-300">
            {students.length === 0 ? (
              <tr>
                <td colSpan="6" className="p-8 text-center text-slate-500">
                  No active student records found in the database system.
                </td>
              </tr>
            ) : (
              students.map((student) => (
                <tr
                  key={student.id}
                  className="hover:bg-slate-800/30 transition-colors"
                >
                  <td className="p-4 font-mono text-xs text-amber-500">
                    {student.student_number || `CAAMS-${student.id}`}
                  </td>
                  <td className="p-4 font-semibold text-slate-200">
                    {student.user ? student.user.name : "System User"}
                  </td>
                  <td className="p-4 text-slate-300">
                    <span className="px-2 py-0.5 text-xs bg-slate-800 rounded border border-slate-700">
                      {student.medical_certificate_class || "None"}
                    </span>
                  </td>
                  <td className="p-4 font-mono text-xs text-slate-400">
                    {student.medical_expiry || "N/A"}
                  </td>
                  <td className="p-4 font-mono text-xs text-slate-400">
                    {student.spl_number || "None"}
                  </td>
                  <td className="p-4 text-emerald-400 font-bold font-mono">
                    {student.total_flight_hours
                      ? `${student.total_flight_hours} Hrs`
                      : "0.00 Hrs"}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* ==================== ផ្ទាំង POPUP MODAL FORM ==================== */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm flex justify-center items-center z-50 p-4">
          <div className="bg-slate-900 border border-slate-800 w-full max-w-md rounded-xl p-6 shadow-2xl">
            <h3 className="text-lg font-bold text-slate-100 mb-1">
              Register Aviation Student
            </h3>
            <p className="text-xs text-slate-400 mb-4">
              Attach an existing user account to the flight academy roster.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4 text-sm">
              <div>
                <label className="block text-xs text-slate-400 mb-1 font-semibold">
                  User Account Selection
                </label>
                {availableUsers.length > 0 ? (
                  /* ប្រសិនបើមានទិន្នន័យបញ្ជីឈ្មោះ វានឹងបង្ហាញជា Dropdown ស្អាតតែម្តង */
                  <select
                    name="user_id"
                    required
                    value={formData.user_id}
                    onChange={handleInputChange}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg p-2 text-slate-100 focus:outline-none focus:border-amber-500"
                  >
                    <option value="">-- Choose Trainee Account --</option>
                    {availableUsers.map((user) => (
                      <option key={user.id} value={user.id}>
                        {user.name} (ID: {user.id})
                      </option>
                    ))}
                  </select>
                ) : (
                  /* បើមិនទាន់មាន API ទាញឈ្មោះទេ គឺទុកប្រឡោះវាយលេខ ID ដដែល ប៉ុន្តែប្តូរជាលេខសាមញ្ញ */
                  <input
                    type="number"
                    name="user_id"
                    required
                    value={formData.user_id}
                    onChange={handleInputChange}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg p-2 text-slate-100 focus:outline-none focus:border-amber-500 font-mono"
                    placeholder="Input true ID (e.g., 2)"
                  />
                )}
              </div>

              <div>
                <label className="block text-xs text-slate-400 mb-1 font-semibold">
                  Medical Certificate Class
                </label>
                <select
                  name="medical_certificate_class"
                  value={formData.medical_certificate_class}
                  onChange={handleInputChange}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg p-2 text-slate-100 focus:outline-none focus:border-amber-500"
                >
                  <option value="Class 1">Class 1 (Commercial/Airlines)</option>
                  <option value="Class 2">Class 2 (Private Pilot)</option>
                  <option value="None">None</option>
                </select>
              </div>

              <div>
                <label className="block text-xs text-slate-400 mb-1 font-semibold">
                  Medical Expiry Date
                </label>
                <input
                  type="date"
                  name="medical_expiry"
                  value={formData.medical_expiry}
                  onChange={handleInputChange}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg p-2 text-slate-100 focus:outline-none focus:border-amber-500 font-mono"
                />
              </div>

              <div>
                <label className="block text-xs text-slate-400 mb-1 font-semibold">
                  SPL Number (Student Pilot License)
                </label>
                <input
                  type="text"
                  name="spl_number"
                  value={formData.spl_number}
                  onChange={handleInputChange}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg p-2 text-slate-100 focus:outline-none focus:border-amber-500 font-mono"
                  placeholder="e.g., SPL-8845"
                />
              </div>

              <div>
                <label className="block text-xs text-slate-400 mb-1 font-semibold">
                  Initial Flight Hours
                </label>
                <input
                  type="number"
                  step="0.01"
                  name="total_flight_hours"
                  required
                  value={formData.total_flight_hours}
                  onChange={handleInputChange}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg p-2 text-slate-100 focus:outline-none focus:border-amber-500 font-mono"
                />
              </div>

              <div className="flex justify-end space-x-3 pt-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold rounded-lg text-xs transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitLoading}
                  className="px-4 py-2 bg-amber-500 hover:bg-amber-600 text-slate-950 font-semibold rounded-lg text-xs transition-colors"
                >
                  {submitLoading ? "Processing..." : "Secure Register"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default StudentList;
