import React, { useState, useEffect, useRef } from "react";
import axios from "axios";
import { Plus, Save, X, Edit, Trash2 } from "lucide-react";

const API_URL = "https://maruthifurniture.in/api/services";

const AdminServices = () => {
  const [data, setData] = useState([]);
  const [form, setForm] = useState({
    title: "",
    paragraph: "",
    image: "", // preview URL string
    file: null, // file object
  });
  const [editingIndex, setEditingIndex] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const fileInputRef = useRef(null);

  useEffect(() => {
    fetchServices();
  }, []);

  const fetchServices = async () => {
    setLoading(true);
    try {
      const res = await axios.get(API_URL);
      console.log(res.data);
      setData(res.data);
      setError("");
    } catch (err) {
      console.error("Error fetching services:", err);
      setError("Failed to load services. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Validate file type
      if (!file.type.startsWith("image/")) {
        setError("Please select a valid image file");
        return;
      }

      // Validate file size (5MB limit)
      if (file.size > 5 * 1024 * 1024) {
        setError("Image size should be less than 5MB");
        return;
      }

      setForm((prev) => ({
        ...prev,
        image: URL.createObjectURL(file),
        file,
      }));
      setError("");
    }
  };

  const handleSave = async () => {
    if (!form.title.trim()) {
      setError("Title is required");
      return;
    }

    if (!form.paragraph.trim()) {
      setError("Description is required");
      return;
    }

    setLoading(true);
    const formData = new FormData();
    formData.append("title", form.title.trim());
    formData.append("paragraph", form.paragraph.trim());
    if (form.file) formData.append("image", form.file);

    try {
      if (editingIndex !== null) {
        const id = data[editingIndex]._id;
        await axios.put(`${API_URL}/${id}`, formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        setSuccess("Service updated successfully!");
      } else {
        await axios.post(API_URL, formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        setSuccess("Service added successfully!");
      }
      fetchServices();
      resetForm();
    } catch (err) {
      console.error("Error saving service:", err);
      setError(
        err.response?.data?.message || "Error saving service. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (index) => {
    const item = data[index];
    setForm({
      title: item.title || "",
      paragraph: item.paragraph || "",
      image: item.image ? `https://maruthifurniture.in/services/${item.image}` : "",
      file: null,
    });
    setEditingIndex(index);
    setShowModal(true);
    setError("");
    setSuccess("");
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleDelete = async (index) => {
    if (!window.confirm("Are you sure you want to delete this service?"))
      return;

    setLoading(true);
    try {
      const id = data[index]._id;
      await axios.delete(`${API_URL}/${id}`);
      setSuccess("Service deleted successfully!");
      fetchServices();
    } catch (err) {
      console.error("Error deleting service:", err);
      setError("Error deleting service. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setForm({
      title: "",
      paragraph: "",
      image: "",
      file: null,
    });
    setEditingIndex(null);
    setShowModal(false);
    setError("");
    setSuccess("");
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  // Auto-clear messages after 5 seconds
  useEffect(() => {
    if (error || success) {
      const timer = setTimeout(() => {
        setError("");
        setSuccess("");
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [error, success]);

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-[#016630]">Admin Services</h1>
          <button
            onClick={() => setShowModal(true)}
            disabled={loading}
            className="flex items-center px-5 py-3 rounded-xl bg-[#016630] text-white font-semibold disabled:opacity-50"
          >
            <Plus className="mr-2" /> Add Service
          </button>
        </div>

        {/* Error and Success Messages */}
        {error && (
          <div className="mb-4 p-4 bg-red-100 border border-red-400 text-red-700 rounded flex justify-between items-center">
            <span>{error}</span>
            <button
              onClick={() => setError("")}
              className="text-red-700 hover:text-red-900"
            >
              ×
            </button>
          </div>
        )}
        {success && (
          <div className="mb-4 p-4 bg-green-100 border border-green-400 text-green-700 rounded flex justify-between items-center">
            <span>{success}</span>
            <button
              onClick={() => setSuccess("")}
              className="text-green-700 hover:text-green-900"
            >
              ×
            </button>
          </div>
        )}

        {showModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
            <div className="bg-white rounded-xl p-6 shadow-lg w-full max-w-3xl relative max-h-[90vh] overflow-y-auto">
              <button
                onClick={resetForm}
                className="absolute top-4 right-4 text-gray-600 hover:text-gray-900"
              >
                <X size={24} />
              </button>

              <h2 className="text-xl font-bold mb-4">
                {editingIndex !== null ? "Edit Service" : "Add New Service"}
              </h2>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Service Title *
                  </label>
                  <input
                    type="text"
                    name="title"
                    placeholder="Enter service title"
                    value={form.title}
                    onChange={handleChange}
                    className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#016630] focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Description *
                  </label>
                  <textarea
                    name="paragraph"
                    placeholder="Enter service description"
                    value={form.paragraph}
                    onChange={handleChange}
                    rows={4}
                    className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#016630] focus:border-transparent"
                  />
                </div>

                {/* Image upload */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Service Image
                  </label>
                  <input
                    type="file"
                    accept="image/*"
                    ref={fileInputRef}
                    onChange={handleFileChange}
                    className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#016630] focus:border-transparent"
                  />
                  <p className="text-sm text-gray-500 mt-1">
                    Supported formats: JPG, PNG, GIF. Max size: 5MB
                  </p>

                  {form.image && (
                    <div className="mt-4 relative w-48 h-48">
                      <img
                        src={form.image}
                        alt="Preview"
                        className="w-48 h-48 object-cover rounded-xl border shadow-sm"
                      />
                      <button
                        onClick={() => {
                          setForm((prev) => ({
                            ...prev,
                            image: "",
                            file: null,
                          }));
                          if (fileInputRef.current)
                            fileInputRef.current.value = "";
                        }}
                        className="absolute top-2 right-2 bg-red-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm hover:bg-red-700 transition-colors"
                        type="button"
                      >
                        &times;
                      </button>
                    </div>
                  )}
                </div>

                <div className="flex gap-4 mt-6">
                  <button
                    onClick={handleSave}
                    disabled={loading}
                    className="flex items-center px-5 py-3 bg-[#016630] text-white rounded-xl hover:bg-[#015627] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    <Save className="mr-2" />
                    {loading
                      ? "Saving..."
                      : editingIndex !== null
                      ? "Update"
                      : "Save"}
                  </button>
                  <button
                    onClick={resetForm}
                    disabled={loading}
                    className="flex items-center px-5 py-3 bg-gray-200 text-gray-800 rounded-xl hover:bg-gray-300 disabled:opacity-50 transition-colors"
                  >
                    <X className="mr-2" /> Cancel
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Services Table */}
        <div className="mt-6 bg-white shadow-lg rounded-xl overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-xl font-semibold text-gray-800">
              Services List {data.length > 0 && `(${data.length})`}
            </h2>
          </div>

          {loading && data.length === 0 ? (
            <div className="p-8 text-center">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#016630] mx-auto"></div>
              <p className="mt-2 text-gray-600">Loading services...</p>
            </div>
          ) : data.length === 0 ? (
            <div className="p-8 text-center">
              <div className="text-gray-400 mb-4">
                <Plus size={48} className="mx-auto" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                No services found
              </h3>
              <p className="text-gray-600 mb-4">
                Get started by adding your first service.
              </p>
              <button
                onClick={() => setShowModal(true)}
                className="px-4 py-2 bg-[#016630] text-white rounded-lg hover:bg-[#015627]"
              >
                Add Your First Service
              </button>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full">
                <thead className="bg-[#016630] text-white">
                  <tr>
                    <th className="px-6 py-4 text-left font-semibold">Image</th>
                    <th className="px-6 py-4 text-left font-semibold">Title</th>
                    <th className="px-6 py-4 text-left font-semibold">
                      Description
                    </th>
                    <th className="px-6 py-4 text-center font-semibold">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {data.map((item, index) => (
                    <tr
                      key={item._id}
                      className="hover:bg-gray-50 transition-colors"
                    >
                      <td className="px-6 py-4">
                        {item.image ? (
                          <img
                            src={`https://maruthifurniture.in/services/${item.image}`}
                            alt={item.title}
                            className="w-16 h-16 object-cover rounded-lg border shadow-sm"
                            onError={(e) => {
                              e.target.src =
                                "https://placehold.co/80x80?text=No+Imag";
                            }}
                          />
                        ) : (
                          <div className="w-16 h-16 bg-gray-200 rounded-lg flex items-center justify-center text-gray-500 text-xs">
                            No Image
                          </div>
                        )}
                      </td>
                      <td className="px-6 py-4">
                        <div className="font-semibold text-gray-900">
                          {item.title}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <p className="text-gray-700 line-clamp-2 max-w-md">
                          {item.paragraph}
                        </p>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex justify-center gap-2">
                          <button
                            onClick={() => handleEdit(index)}
                            disabled={loading}
                            className="px-3 py-2 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200 disabled:opacity-50 transition-colors"
                            title="Edit Service"
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDelete(index)}
                            disabled={loading}
                            className="px-3 py-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 disabled:opacity-50 transition-colors"
                            title="Delete Service"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminServices;
