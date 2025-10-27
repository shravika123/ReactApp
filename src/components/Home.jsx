import React, { useCallback, useState } from "react";
import { NameStep } from "./NameStep";
import { InterestStep } from "./InterestStep";
import { BrandsStep } from "./BrandsStep";
import { Steps } from "./Steps";

export const Home = () => {
  const [selectedTab, setSelectedTab] = useState(0);
  const [data, setData] = useState({
    name: "",
    interest: [],
    brandInstance: "",
    brands: [],
  });

  const handleFieldChange = useCallback((field, newValue) => {
    setData((prevData) => ({
      ...prevData,
      [field]: newValue,
    }));
  }, []);

  const handleAppendChange = useCallback((field, newValue) => {
    setData((prevData) => ({
      ...prevData,
      [field]: prevData[field].concat(newValue),
    }));
  }, []);

  const SelectedComponent = Steps[selectedTab].component;
  const currentTab = Steps[selectedTab];

  console.log(data, "data here");

  return (
    <div>
      {/* {currentTab.label} */}
      <div>
        <SelectedComponent
          data={data}
          handleFieldChange={handleFieldChange}
          handleAppendChange={handleAppendChange}
        />
      </div>
      <div className="footer">
        {currentTab.Back && (
          <button onClick={() => setSelectedTab((prev) => prev - 1)}>
            {currentTab.Back}
          </button>
        )}
        <p>
          {currentTab.id}/{Steps.length}
        </p>
        {currentTab.Next && (
          <button onClick={() => setSelectedTab((prev) => prev + 1)}>
            {currentTab.Next}
          </button>
        )}
      </div>
    </div>
  );
};
