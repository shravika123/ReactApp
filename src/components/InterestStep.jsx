import React, { useState } from "react";

export const InterestStep = React.memo((props) => {
  const { data, handleAppendChange } = props;
  const options = ["Lifestyle", "Beauty", "Food"];

  return (
    <div>
      <p>Hi {data?.name}!</p>
      <p>What are your expertise?</p>
      <div className="checkbox-body">
        {options.map((option, id) => (
          <div key={id}>
            <input
              type="checkbox"
              label="label"
              onClick={() => handleAppendChange("interest", option)}
            />
            {option}
          </div>
        ))}
      </div>
    </div>
  );
});
