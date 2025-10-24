import React from "react";

const DataSaveCard = ({ lebel, placeholder,onChange }) => {
  return (
    <>
      <div className="">
        <div className="flex flex-col">
          <label htmlFor="facebookName" className="font-bold">
            {lebel} <span className="text-red-500">*</span>
          </label>
          <input
            onChange={onChange}
            type="text"
            id="facebookName"
            placeholder={placeholder}
            className="p-2 border rounded"
          />
        </div>
      </div>
    </>
  );
};

export default DataSaveCard;
