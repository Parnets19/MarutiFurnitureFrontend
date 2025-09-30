import React, { useState, useEffect } from "react";
import { Plus, Save, X, Edit, Trash2 } from "lucide-react";
import axios from "axios";

const API_URL = "https://marutifurniture.onrender.com/api/contactcards"; // Replace with your backend URL

const AdminContactCard = () => {
  const [form, setForm] = useState({
    title: "",
    phone: [""],
    email: [""],
    address: "",
  });
  const [data, setData] = useState([]);
  const [editingIndex, setEditingIndex] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [errors, setErrors] = useState({});

  // Fetch data from backend on mount
  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const res = await axios.get(API_URL);
      setData(res.data || []);
    } catch (error) {
      console.error("Error fetching contact cards:", error);
    }
  };

  // Validation
  const validateForm = () => {
    const newErrors = {};
    if (!form.title.trim()) newErrors.title = "Title is required";
    if (!form.phone.length || form.phone.some((p) => !p.trim()))
      newErrors.phone = "At least one phone number is required";
    if (!form.email.length || form.email.some((e) => !e.trim()))
      newErrors.email = "At least one email address is required";
    if (!form.address.trim()) newErrors.address = "Address is required";
    else if (form.address.trim().length < 10)
      newErrors.address = "Address should be at least 10 characters long";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Input change
  const handleChange = (e, index = null, field = null) => {
    const { name, value } = e.target;
    if (field && index !== null) {
      const updated = [...form[field]];
      updated[index] = value;
      setForm({ ...form, [field]: updated });
    } else {
      setForm({ ...form, [name]: value });
    }
    if (errors[name] || errors[field])
      setErrors({ ...errors, [name]: "", [field]: "" });
  };

  const addField = (field) =>
    setForm({ ...form, [field]: [...form[field], ""] });
  const removeField = (index, field) =>
    setForm({ ...form, [field]: form[field].filter((_, i) => i !== index) });

  // Save or Update
  const handleSave = async () => {
    if (!validateForm()) return;

    try {
      if (editingIndex !== null) {
        // Update
        const id = data[editingIndex]._id;
        await axios.put(`${API_URL}/${id}`, form);
      } else {
        // Create
        await axios.post(API_URL, form);
      }
      fetchData();
      resetForm();
    } catch (error) {
      console.error("Error saving contact card:", error);
      alert("Failed to save contact card");
    }
  };

  const resetForm = () => {
    setForm({ title: "", phone: [""], email: [""], address: "" });
    setErrors({});
    setEditingIndex(null);
    setShowForm(false);
  };

  const handleEdit = (index) => {
    setForm(data[index]);
    setEditingIndex(index);
    setShowForm(true);
    setErrors({});
  };

  const handleDelete = async (index) => {
    if (!window.confirm("Are you sure you want to delete this contact?"))
      return;
    try {
      const id = data[index]._id;
      await axios.delete(`${API_URL}/${id}`);
      fetchData();
    } catch (error) {
      console.error("Error deleting contact card:", error);
      alert("Failed to delete contact card");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-[#016630]">
            Admin Panel – Contact Cards
          </h1>
          {!showForm && (
            <button
              onClick={() => setShowForm(true)}
              className="flex items-center px-5 py-3 rounded-xl bg-[#016630] text-white font-semibold hover:scale-105 transition-transform shadow-lg"
            >
              <Plus className="mr-2" /> Add Contact Info
            </button>
          )}
        </div>

        {/* Form */}
        {showForm && (
          <div className="bg-white border border-[#016630]/20 rounded-2xl p-6 shadow-lg mb-8 space-y-4">
            {/* Title */}
            <div>
              <label htmlFor="title" className="block font-semibold mb-1">
                Title *
              </label>
              <input
                type="text"
                id="title"
                name="title"
                value={form.title}
                onChange={handleChange}
                placeholder="Enter title"
                autoComplete="organization"
                className={`p-3 border rounded-xl w-full ${
                  errors.title ? "border-red-500" : "border-gray-300"
                }`}
              />
              {errors.title && (
                <p className="text-red-500 text-sm mt-1">{errors.title}</p>
              )}
            </div>

            {/* Phone */}
            <div>
              <label className="block font-semibold mb-1">
                Phone Numbers *
              </label>
              {form.phone.map((phone, index) => (
                <div key={index} className="flex items-center space-x-2 mb-2">
                  <input
                    type="tel"
                    id={`phone-${index}`}
                    name={`phone-${index}`}
                    value={phone}
                    onChange={(e) => handleChange(e, index, "phone")}
                    placeholder={`Enter phone ${index + 1}`}
                    autoComplete="tel"
                    className={`p-3 border rounded-xl w-full ${
                      errors.phone ? "border-red-500" : "border-gray-300"
                    }`}
                  />
                  {form.phone.length > 1 && (
                    <button
                      onClick={() => removeField(index, "phone")}
                      className="px-3 py-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>
              ))}
              <button
                onClick={() => addField("phone")}
                className="mt-2 px-4 py-2 bg-green-100 text-green-700 rounded-lg hover:bg-green-200"
              >
                + Add Another Phone
              </button>
              {errors.phone && (
                <p className="text-red-500 text-sm mt-1">{errors.phone}</p>
              )}
            </div>

            {/* Email */}
            <div>
              <label className="block font-semibold mb-1">
                Email Addresses *
              </label>
              {form.email.map((email, index) => (
                <div key={index} className="flex items-center space-x-2 mb-2">
                  <input
                    type="email"
                    id={`email-${index}`}
                    name={`email-${index}`}
                    value={email}
                    onChange={(e) => handleChange(e, index, "email")}
                    placeholder={`Enter email ${index + 1}`}
                    autoComplete="email"
                    className={`p-3 border rounded-xl w-full ${
                      errors.email ? "border-red-500" : "border-gray-300"
                    }`}
                  />
                  {form.email.length > 1 && (
                    <button
                      onClick={() => removeField(index, "email")}
                      className="px-3 py-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>
              ))}
              <button
                onClick={() => addField("email")}
                className="mt-2 px-4 py-2 bg-green-100 text-green-700 rounded-lg hover:bg-green-200"
              >
                + Add Another Email
              </button>
              {errors.email && (
                <p className="text-red-500 text-sm mt-1">{errors.email}</p>
              )}
            </div>

            {/* Address */}
            <div>
              <label htmlFor="address" className="block font-semibold mb-1">
                Address *
              </label>
              <textarea
                id="address"
                name="address"
                value={form.address}
                onChange={handleChange}
                rows="3"
                placeholder="Enter address..."
                autoComplete="street-address"
                className={`p-3 border rounded-xl w-full ${
                  errors.address ? "border-red-500" : "border-gray-300"
                }`}
              />
              {errors.address && (
                <p className="text-red-500 text-sm mt-1">{errors.address}</p>
              )}
            </div>

            {/* Buttons */}
            <div className="flex space-x-3 pt-2">
              <button
                onClick={handleSave}
                className="flex items-center px-5 py-3 rounded-xl bg-[#016630] text-white font-semibold hover:scale-105 transition-transform shadow-lg"
              >
                <Save className="mr-2" />
                {editingIndex !== null ? "Update" : "Save"}
              </button>
              <button
                onClick={resetForm}
                className="flex items-center px-5 py-3 rounded-xl bg-gray-200 hover:bg-gray-300 text-gray-700 font-semibold shadow"
              >
                <X className="mr-2" /> Cancel
              </button>
            </div>
          </div>
        )}

        {/* Table */}
        <div className="overflow-x-auto bg-white border border-[#016630]/20 rounded-2xl shadow-lg">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#016630] text-white">
                <th className="p-3">SL No</th>
                <th className="p-3">Title</th>
                <th className="p-3">Phone</th>
                <th className="p-3">Email</th>
                <th className="p-3">Address</th>
                <th className="p-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {data.length > 0 ? (
                data.map((item, index) => (
                  <tr key={item._id} className="border-b hover:bg-gray-50">
                    <td className="p-3 text-center">{index + 1}</td>
                    <td className="p-3 font-semibold">{item.title}</td>
                    <td className="p-3 text-gray-600">
                      {(item.phone && item.phone.filter((p) => p).join(", ")) ||
                        "-"}
                    </td>
                    <td className="p-3 text-gray-600">
                      {(item.email && item.email.filter((e) => e).join(", ")) ||
                        "-"}
                    </td>
                    <td className="p-3 text-gray-600">{item.address || "-"}</td>
                    <td className="p-3">
                      <div className="flex space-x-2">
                        <button
                          onClick={() => handleEdit(index)}
                          className="px-3 py-2 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200 flex items-center"
                        >
                          <Edit className="w-4 h-4 mr-1" />
                        </button>
                        <button
                          onClick={() => handleDelete(index)}
                          className="px-3 py-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 flex items-center"
                        >
                          <Trash2 className="w-4 h-4 mr-1" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="6"
                    className="p-6 text-center text-gray-500 text-lg"
                  >
                    No contact cards yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminContactCard;
