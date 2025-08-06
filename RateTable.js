import React, { useEffect, useState } from "react";
import Modal from "./Modal";
import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  updateDoc,
  doc,
} from "firebase/firestore";
import { db } from "../firebase";
import Addbutton from "./Addbutton";
import SortingDetails from "./SortingDetails";
import LoadingSpin from "./LoadingSpin";
import Card from "./Card";

export default function RateTable() {
  const containerTypes = ["20ft", "40ft", "Lorry", "Van"];
  const [selectedContainer, setSelectedContainer] = useState("");
  const [selectedMonth, setSelectedMonth] = useState("");

  const [search, setSearch] = useState("");
  const [rates, setRates] = useState([]);
  const [loading, setLoading] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({
    customer: "",
    location: "",
    marketing: "",
    container: containerTypes[0],
    rate: "",
  });

  // 🔄 Load data from Firestore
  useEffect(() => {
    const fetchRates = async () => {
      setLoading(true);
      try {
        const snapshot = await getDocs(collection(db, "rates"));
        const fetched = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setRates(fetched);
      } catch (error) {
        console.error("Error fetching rates:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchRates();
  }, []);

  // 🧠 Handlers
  const handleOpenModal = (item = null) => {
    if (item) {
      setEditingId(item.id);
      setForm(item);
    } else {
      setEditingId(null);
      setForm({
        customer: "",
        location: "",
        marketing: "",
        container: containerTypes[0],
        rate: "",
      });
    }
    setModalOpen(true);
  };

  const handleCloseModal = () => setModalOpen(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSave = async () => {
    try {
      if (editingId) {
        const ref = doc(db, "rates", editingId);
        await updateDoc(ref, form);
      } else {
        await addDoc(collection(db, "rates"), {
          ...form,
          date: new Date().toISOString(), // 💡 new field
        });
      }

      // Refresh data
      const snapshot = await getDocs(collection(db, "rates"));
      const updated = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setRates(updated);
      handleCloseModal();
    } catch (err) {
      console.error("Error saving rate:", err);
    }
  };

  const handleDelete = async (id) => {
    const confirm = window.confirm(
      "Are you sure you want to delete this rate?"
    );
    if (!confirm) return;

    try {
      await deleteDoc(doc(db, "rates", id));
      setRates(rates.filter((item) => item.id !== id));
    } catch (err) {
      console.error("Error deleting:", err);
    }
  };

  const filtered = rates.filter((item) => {
    const matchSearch = Object.values(item).some((val) =>
      val?.toString().toLowerCase().includes(search.toLowerCase())
    );

    const matchContainer =
      selectedContainer === "" || item.container === selectedContainer;

    const matchMonth =
      selectedMonth === "" ||
      (item.date &&
        new Date(item.date).getMonth() + 1 === parseInt(selectedMonth));

    return matchSearch && matchContainer && matchMonth;
  });

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold text-center mb-4">Rate</h1>

      <Addbutton
        search={search}
        setSearch={setSearch}
        handleOpenModal={handleOpenModal}
      />

      <SortingDetails
        selectedContainer={selectedContainer}
        containerTypes={containerTypes}
        setSelectedContainer={setSelectedContainer}
        selectedMonth={selectedMonth}
        setSelectedMonth={setSelectedMonth}
      />

      {loading ? (
        <LoadingSpin />
      ) : (
        <div className="space-y-4">
          {filtered.length > 0 ? (
            filtered.map((item) => (
              <Card
                handleDelete={handleDelete}
                item={item}
                handleOpenModal={handleOpenModal}
              />
            ))
          ) : (
            <p className="text-center text-gray-500">No results found.</p>
          )}
        </div>
      )}

      {/* Modal */}
      {modalOpen && (
        <Modal
          containerTypes={containerTypes}
          editingID={editingId}
          form={form}
          handleChange={handleChange}
          handleSave={handleSave}
          handleCloseModal={handleCloseModal}
        />
      )}
    </div>
  );
}
