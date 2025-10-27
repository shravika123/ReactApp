import React, { useState } from "react";

export const SummaryStep = React.memo((props) => {
  const { data } = props;

  return (
    <div>
      <p></p>
      <p>Have you collaborated with brands in the past?</p>
      <div>
        
      </div>
      {data.brands.map((each) => (
        <chip className="chip">{each}</chip>
      ))}
    </div>
  );
});
