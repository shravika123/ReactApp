import React, { useState } from "react";

export const NameStep = React.memo((props) => {
  const { data, handleFieldChange } = props;

  return (
    <div>
      <p>Welcome!</p>
      <p>How should we call you?</p>
      <div>
        Name:
        <input
          label="name"
          type="text"
          value={data.name}
          onChange={(e) => handleFieldChange("name", e.target.value)}
        />
      </div>
    </div>
  );
});
