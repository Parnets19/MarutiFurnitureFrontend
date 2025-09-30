import React, { useState, useEffect, useRef } from "react";
import axios from "axios";
import { Plus, Save, X, Edit, Trash2 } from "lucide-react";

const API_URL = "https://marutifurniture.onrender.com/api/services";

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
  const fileInputRef = useRef(null);

  useEffect(() => {
    fetchServices();
  }, []);

  const fetchServices = async () => {
    try {
      const res = await axios.get(API_URL);
      setData(res.data);
    } catch (err) {
      console.error("Error fetching services:", err);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setForm((prev) => ({
        ...prev,
        image: URL.createObjectURL(file),
        file,
      }));
    }
  };

  const handleSave = async () => {
    if (!form.title) {
      alert("Title is required");
      return;
    }

    const formData = new FormData();
    formData.append("title", form.title);
    formData.append("paragraph", form.paragraph);
    if (form.file) formData.append("image", form.file);

    try {
      if (editingIndex !== null) {
        const id = data[editingIndex]._id;
        await axios.put(`${API_URL}/${id}`, formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
      } else {
        await axios.post(API_URL, formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
      }
      fetchServices();
      resetForm();
    } catch (err) {
      console.error("Error saving service:", err);
    }
  };

  const handleEdit = (index) => {
    const item = data[index];
    setForm({
      title: item.title || "",
      paragraph: item.paragraph || "",
      image: item.image
        ? `https://marutifurniture.onrender.com/services/${item.image}`
        : "",
      file: null,
    });
    setEditingIndex(index);
    setShowModal(true);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleDelete = async (index) => {
    if (!window.confirm("Are you sure?")) return;
    try {
      const id = data[index]._id;
      await axios.delete(`${API_URL}/${id}`);
      fetchServices();
    } catch (err) {
      console.error("Error deleting service:", err);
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
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between mb-6">
          <h1 className="text-3xl font-bold text-[#016630]">Admin Services</h1>
          <button
            onClick={() => setShowModal(true)}
            className="flex items-center px-5 py-3 rounded-xl bg-[#016630] text-white font-semibold"
          >
            <Plus className="mr-2" /> Add Service
          </button>
        </div>

        {showModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
            <div className="bg-white rounded-xl p-6 shadow-lg w-full max-w-3xl relative">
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
                <input
                  type="text"
                  name="title"
                  placeholder="Title"
                  value={form.title}
                  onChange={handleChange}
                  className="w-full p-3 border rounded-xl"
                />
                <input
                  type="text"
                  name="paragraph"
                  placeholder="Paragraph"
                  value={form.paragraph}
                  onChange={handleChange}
                  className="w-full p-3 border rounded-xl"
                />

                {/* Image upload */}
                <div>
                  <label className="font-semibold">Upload Image</label>
                  <input
                    type="file"
                    accept="image/*"
                    ref={fileInputRef}
                    onChange={handleFileChange}
                    className="mt-2 p-2 border rounded-xl"
                  />
                  {form.image && (
                    <div className="mt-4 relative w-32 h-32">
                      <img
                        src={form.image}
                        alt="Preview"
                        className="w-32 h-32 object-cover rounded-xl border"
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
                        className="absolute top-1 right-1 bg-red-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm"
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
                    className="flex items-center px-5 py-3 bg-[#016630] text-white rounded-xl"
                  >
                    <Save className="mr-2" />
                    {editingIndex !== null ? "Update" : "Save"}
                  </button>
                  <button
                    onClick={resetForm}
                    className="flex items-center px-5 py-3 bg-gray-200 rounded-xl"
                  >
                    <X className="mr-2" /> Cancel
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Services Table */}
        <div className="mt-6 bg-white shadow rounded overflow-x-auto">
          <table className="min-w-full">
            <thead className="bg-[#016630] text-white">
              <tr>
                <th className="px-4 py-3 text-left">Image</th>
                <th className="px-4 py-3 text-left">Title</th>
                <th className="px-4 py-3 text-left">Paragraph</th>
                <th className="px-4 py-3 text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {data.map((item, index) => (
                <tr key={item._id} className="border-b hover:bg-gray-50">
                  <td className="px-4 py-3">
                    {item.image && (
                      <img
                        src={`https://marutifurniture.onrender.com/services/${item.image}`}
                        alt={item.title}
                        className="w-12 h-12 object-cover rounded border"
                      />
                    )}
                  </td>
                  <td className="px-4 py-3 font-semibold">{item.title}</td>
                  <td className="px-4 py-3">{item.paragraph}</td>
                  <td className="px-4 py-3 flex justify-center gap-2">
                    <button
                      onClick={() => handleEdit(index)}
                      className="px-3 py-2 bg-blue-100 text-blue-600 rounded"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(index)}
                      className="px-3 py-2 bg-red-100 text-red-600 rounded"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminServices;
