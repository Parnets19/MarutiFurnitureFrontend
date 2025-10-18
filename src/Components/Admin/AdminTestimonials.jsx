import React, { useState, useEffect } from "react";
import { Plus, Save, X, Edit, Trash2, Star } from "lucide-react";
import axios from "axios";

const API_URL = "https://maruthifurniture.in/api/testimonials";

const AdminTestimonials = () => {
  const [form, setForm] = useState({
    text: "",
    name: "",
    designation: "",
    rating: 5,
  });
  const [data, setData] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);

  // ✅ Fetch testimonials
  useEffect(() => {
    fetchTestimonials();
  }, []);

  const fetchTestimonials = async () => {
    try {
      const res = await axios.get(API_URL);
      setData(res.data);
    } catch (error) {
      console.error("Error fetching testimonials:", error);
    }
  };

  // ✅ Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  // ✅ Handle rating change
  const handleRatingChange = (rating) => {
    setForm({ ...form, rating });
  };

  // ✅ Render star rating input
  const renderStarRating = () => {
    return (
      <div className="flex space-x-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            onClick={() => handleRatingChange(star)}
            className={`p-1 rounded ${
              star <= form.rating
                ? "text-yellow-400"
                : "text-gray-300"
            } hover:text-yellow-400 transition-colors`}
          >
            <Star className="w-6 h-6 fill-current" />
          </button>
        ))}
        <span className="ml-2 text-sm text-gray-600">
          {form.rating} star{form.rating !== 1 ? "s" : ""}
        </span>
      </div>
    );
  };

  // ✅ Render star display
  const renderStarDisplay = (rating) => {
    return (
      <div className="flex space-x-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`w-4 h-4 ${
              star <= rating ? "text-yellow-400 fill-current" : "text-gray-300"
            }`}
          />
        ))}
      </div>
    );
  };

  // ✅ Save or Update
  const handleSave = async () => {
    try {
      if (editingId) {
        await axios.put(`${API_URL}/${editingId}`, form);
      } else {
        await axios.post(API_URL, form);
      }
      fetchTestimonials();
      resetForm();
    } catch (error) {
      console.error("Error saving testimonial:", error);
    }
  };

  // ✅ Edit testimonial
  const handleEdit = (item) => {
    setForm({
      text: item.text,
      name: item.name,
      designation: item.designation,
      rating: item.rating || 5,
    });
    setEditingId(item._id);
    setShowForm(true);
  };

  // ✅ Delete testimonial
  const handleDelete = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      fetchTestimonials();
    } catch (error) {
      console.error("Error deleting testimonial:", error);
    }
  };

  // ✅ Reset form
  const resetForm = () => {
    setForm({ text: "", name: "", designation: "", rating: 5 });
    setEditingId(null);
    setShowForm(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-[#016630]">
            Admin Panel – Testimonials
          </h1>
          {!showForm && (
            <button
              onClick={() => setShowForm(true)}
              className="flex items-center px-5 py-3 rounded-xl bg-gradient-to-r from-[#016630] to-[#016630] text-white font-semibold hover:scale-105 transition-transform shadow-lg"
            >
              <Plus className="mr-2" /> Add Testimonial
            </button>
          )}
        </div>

        {/* Form */}
        {showForm && (
          <div className="bg-white border border-[#083744]/20 rounded-2xl p-6 shadow-lg mb-8 space-y-4">
            <div>
              <label className="block font-semibold mb-1">Text</label>
              <input
                type="text"
                name="text"
                value={form.text}
                onChange={handleChange}
                placeholder="Enter testimonial text"
                className="p-3 border rounded-xl border-[#083744]/20 focus:ring-2 focus:ring-[#ccb28b] w-full"
              />
            </div>

            <div>
              <label className="block font-semibold mb-1">Name</label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Enter client name"
                className="p-3 border rounded-xl border-[#083744]/20 focus:ring-2 focus:ring-[#ccb28b] w-full"
              />
            </div>

            <div>
              <label className="block font-semibold mb-1">Designation</label>
              <input
                type="text"
                name="designation"
                value={form.designation}
                onChange={handleChange}
                placeholder="Enter designation"
                className="p-3 border rounded-xl border-[#083744]/20 focus:ring-2 focus:ring-[#ccb28b] w-full"
              />
            </div>

            <div>
              <label className="block font-semibold mb-1">Rating</label>
              {renderStarRating()}
            </div>

            <div className="flex space-x-3">
              <button
                onClick={handleSave}
                className="flex items-center px-5 py-3 rounded-xl bg-gradient-to-r from-[#016630] to-[#016630] text-white font-semibold hover:scale-105 transition-transform shadow-lg"
              >
                <Save className="mr-2" />
                {editingId ? "Update" : "Save"}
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

        {/* Testimonials Table */}
        <div className="overflow-x-auto bg-white border border-[#083744]/20 rounded-2xl shadow-lg">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#016630] text-white">
                <th className="p-3">Text</th>
                <th className="p-3">Name</th>
                <th className="p-3">Designation</th>
                <th className="p-3">Rating</th>
                <th className="p-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {data.map((item) => (
                <tr key={item._id} className="border-b hover:bg-gray-50">
                  <td className="p-3">{item.text}</td>
                  <td className="p-3 font-semibold">{item.name}</td>
                  <td className="p-3">{item.designation}</td>
                  <td className="p-3">{renderStarDisplay(item.rating || 5)}</td>
                  <td className="p-3">
                    <div className="flex space-x-2">
                      <button
                        onClick={() => handleEdit(item)}
                        className="px-3 py-2 bg-blue-100 text-blue-600 rounded-lg flex items-center hover:bg-blue-200"
                      >
                        <Edit className="w-4 h-4 mr-1" />
                      </button>
                      <button
                        onClick={() => handleDelete(item._id)}
                        className="px-3 py-2 bg-red-100 text-red-600 rounded-lg flex items-center hover:bg-red-200"
                      >
                        <Trash2 className="w-4 h-4 mr-1" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {data.length === 0 && (
                <tr>
                  <td colSpan="5" className="text-center p-4 text-gray-500">
                    No testimonials found.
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

export default AdminTestimonials;
