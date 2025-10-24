import React, { useState } from "react";

const DataSave = () => {
  const [formData, setFormData] = useState({
    facebookName: "",
    clientName: "",
    number: "",
    rent: "",
    house: "",
    address: "",
    postLink: "",
    ssLink: "",
  });

  const [errors, setErrors] = useState({});

  // Input change handle
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" }); // typing করলে error clear হবে
  };

  // Save function
  const handlesave = async (e) => {
    e.preventDefault();

    // Validation
    let newErrors = {};
    Object.keys(formData).forEach((key) => {
      if (!formData[key]) newErrors[key] = `${key.replace(/([A-Z])/g, " $1")} is required`;
    });
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return; // error থাকলে stop

    const url = "https://script.google.com/macros/s/AKfycbwxEAKT1vpmk0XHWxz2jsvrdR1dhhEx7zyit_07UXlqnkqnQ5ZrWfPFXSUiToYZRCo/exec";

    try {
      const res = await fetch(url, {
        method: "POST",
        mode: "cors", // CORS-safe
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!res.ok) throw new Error("Network response was not ok");

      const data = await res.json();
      console.log("Success:", data);
      alert("Data Saved Successfully!");

      // Form clear
      setFormData({
        facebookName: "",
        clientName: "",
        number: "",
        rent: "",
        house: "",
        address: "",
        postLink: "",
        ssLink: "",
      });
    } catch (err) {
      console.error("Error:", err);
      alert("Data not saved! Check console for errors.");
    }
  };

  return (
    <div className="w-[800px] mx-auto py-6">
      <h1 className="text-center text-3xl font-bold mb-6">Create Rental Details</h1>
      <form className="grid grid-cols-2 gap-4" onSubmit={handlesave}>
        {Object.keys(formData).map((key) => (
          <div
            key={key}
            className={key.includes("Link") || key === "ssLink" ? "col-span-2" : ""}
          >
            <label className="font-bold capitalize">{key.replace(/([A-Z])/g, " $1")}</label>
            <input
              type="text"
              name={key}
              value={formData[key]}
              onChange={handleChange}
              placeholder={`Enter ${key.replace(/([A-Z])/g, " $1")}`}
              className="p-2 border rounded w-full"
            />
            {errors[key] && <p className="text-red-500 text-sm">{errors[key]}</p>}
          </div>
        ))}
        <button
          type="submit"
          className="col-span-2 mt-4 py-2 bg-green-600 text-white font-bold rounded hover:bg-green-700 transition"
        >
          Save
        </button>
      </form>
    </div>
  );
};

export default DataSave;
