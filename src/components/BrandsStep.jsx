import React, { useState } from "react";

export const BrandsStep = React.memo((props) => {
  const { data, handleFieldChange } = props;

  return (
    <div>
      <p>One last thing!</p>
      <p>Have you collaborated with brands in the past?</p>
      <div>
        Enter Brand Name:
        <input
          label="brandname"
          type="text"
          value={data.brandInstance}
          onChange={(e) => handleFieldChange("brandInstance", e.target.value)}
        />
        <button>Add</button>
      </div>
      {data.brands.map((each) => (
        <chip className="chip">Hi</chip>
      ))}
    </div>
  );
});
