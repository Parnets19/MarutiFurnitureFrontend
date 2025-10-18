import React, { useState, useRef, useEffect } from "react";
import { Plus, Edit, Trash2, Save, X } from "lucide-react";
import axios from "axios";

const API_URL = "https://maruthifurniture.in/api/banners";

const AdminBanner = () => {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({
    title: "",
    text: "",
    description: "", // Added description here
    image: "",
    file: null,
  });
  const [editingIndex, setEditingIndex] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const fileInputRef = useRef(null);

  useEffect(() => {
    fetchBanners();
  }, []);

  const fetchBanners = async () => {
    try {
      const res = await axios.get(API_URL);
      setItems(res.data);
    } catch (error) {
      console.error("Error fetching banners:", error);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setForm({
        ...form,
        image: URL.createObjectURL(file),
        file,
      });
    }
  };

  const handleSave = async () => {
    if (!form.title || !form.text) return;

    const formData = new FormData();
    formData.append("title", form.title);
    formData.append("text", form.text);
    formData.append("description", form.description); // append description
    if (form.file) formData.append("image", form.file);

    try {
      if (editingIndex !== null) {
        const id = items[editingIndex]._id;
        await axios.put(`${API_URL}/${id}`, formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
      } else {
        await axios.post(API_URL, formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
      }
      fetchBanners();
      resetForm();
    } catch (error) {
      console.error("Error saving banner:", error);
      alert("Failed to save banner");
    }
  };

  const handleEdit = (index) => {
    const banner = items[index];
    setForm({
      title: banner.title,
      text: banner.text,
      description: banner.description || "", // load description on edit
      image: `https://maruthifurniture.in/banner/${banner.image}`,
      file: null,
    });
    setEditingIndex(index);
    setShowModal(true);
  };

  const handleDelete = async (index) => {
    try {
      const id = items[index]._id;
      await axios.delete(`${API_URL}/${id}`);
      fetchBanners();
    } catch (error) {
      console.error("Error deleting banner:", error);
      alert("Failed to delete banner");
    }
  };

  const resetForm = () => {
    setForm({ title: "", text: "", description: "", image: "", file: null });
    setEditingIndex(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
    setShowModal(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-[#016630]">
            Admin Panel – Manage Banner
          </h1>
          <button
            onClick={() => setShowModal(true)}
            className="flex items-center px-5 py-3 rounded-xl bg-[#016630] text-white font-semibold hover:scale-105 transition-transform shadow-lg"
          >
            <Plus className="mr-2" /> Add New
          </button>
        </div>

        {/* Modal */}
        {showModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
            <div className="bg-white rounded-2xl shadow-lg p-6 w-full max-w-2xl relative">
              <button
                onClick={resetForm}
                className="absolute top-4 right-4 text-gray-600 hover:text-gray-900"
              >
                <X size={24} />
              </button>
              <h2 className="text-xl font-bold mb-4">
                {editingIndex !== null ? "Edit Banner" : "Add New Banner"}
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 mb-4">
                <input
                  type="text"
                  name="title"
                  placeholder="Title"
                  value={form.title}
                  onChange={handleChange}
                  className="p-3 border rounded-xl"
                />
                <input
                  type="text"
                  name="text"
                  placeholder="Text"
                  value={form.text}
                  onChange={handleChange}
                  className="p-3 border rounded-xl"
                />
                <input
                  type="text"
                  name="description"
                  placeholder="Description"
                  value={form.description}
                  onChange={handleChange}
                  className="p-3 border rounded-xl"
                />
                <input
                  type="file"
                  accept="image/*"
                  ref={fileInputRef}
                  onChange={handleFileChange}
                  className="p-3 border rounded-xl"
                />
              </div>

              {form.image && (
                <div className="mb-4">
                  <img
                    src={form.image}
                    alt="Preview"
                    className="w-40 h-24 object-cover rounded-lg border"
                  />
                </div>
              )}

              <div className="flex space-x-3">
                <button
                  onClick={handleSave}
                  className="flex items-center px-5 py-3 rounded-xl bg-[#016630] text-white font-semibold hover:scale-105 transition-transform shadow-lg"
                >
                  {editingIndex !== null ? (
                    <Save className="mr-2" />
                  ) : (
                    <Plus className="mr-2" />
                  )}
                  {editingIndex !== null ? "Save Changes" : "Add Item"}
                </button>
                <button
                  onClick={resetForm}
                  className="flex items-center px-5 py-3 rounded-xl bg-gray-200 hover:bg-gray-300 text-gray-700 font-semibold shadow"
                >
                  <X className="mr-2" /> Cancel
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Table */}
        <div className="overflow-x-auto bg-white border rounded-2xl shadow-lg mt-6">
          <table className="w-full text-left border-collapse">
            <thead className="bg-[#016630] text-white">
              <tr>
                <th className="p-4">SLNO</th>
                <th className="p-4">Image</th>
                <th className="p-4">Title</th>
                <th className="p-4">Text</th>
                <th className="p-4">Description</th>{" "}
                {/* Added Description column */}
                <th className="p-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {items.length > 0 ? (
                items.map((item, index) => (
                  <tr key={item._id} className="border-t hover:bg-gray-50">
                    <td className="p-4">{index + 1}</td>
                    <td className="p-4">
                      <img
                        src={`https://maruthifurniture.in/banner/${item.image}`}
                        alt={item.title}
                        className="w-20 h-12 object-cover rounded-lg"
                      />
                    </td>
                    <td className="p-4 font-medium">{item.title}</td>
                    <td className="p-4">{item.text}</td>
                    <td className="p-4">{item.description}</td>{" "}
                    {/* Display description */}
                    <td className="p-4 flex space-x-2">
                      <button
                        onClick={() => handleEdit(index)}
                        className="p-2 rounded-lg bg-[#016630]/10 hover:bg-[#016630]/20 text-[#016630]"
                      >
                        <Edit size={18} />
                      </button>
                      <button
                        onClick={() => handleDelete(index)}
                        className="p-2 rounded-lg bg-red-100 hover:bg-red-200 text-red-600"
                      >
                        <Trash2 size={18} />
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="6"
                    className="p-6 text-center text-gray-500 text-lg"
                  >
                    No banners yet.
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

export default AdminBanner;
