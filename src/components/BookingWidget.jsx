import { useState } from "react";

const BookingWidget = () => {
  const [activeTab, setActiveTab] = useState("distance");

  const tabs = [
    { id: "distance", label: "Distance" },
    { id: "hourly", label: "Hourly" },
    { id: "flatrate", label: "Flat Rate" },
  ];

  const activeClass = "px-6 py-4 bg-elevated"
  const IdleClass = "px-6 py-4 bg-surface"

  return (
    <div className="absolute bottom-0">
      {/* Tabs */}
      <div>
        {tabs.map((tab) => (
          <button className={activeTab === tab.id ? activeClass : IdleClass} key={tab.id} onClick={() => setActiveTab(tab.id)}>
            {tab.label}
          </button>
        ))}
      </div>
      <div className="flex">
        <div className="px-6 py-4 flex flex-col">
          <span>Pick Up Address</span>
          <span>Trincomalee</span>
        </div>
        <div className="px-6 py-4 flex flex-col">
          <span>Drop Off Address</span>
          <span>Colombo</span>
        </div>
        <div className="px-6 py-4 flex flex-col">
          <span>Pick Up Date</span>
          <span>12.06.2023</span>
        </div>
        <div className="px-6 py-4 flex flex-col">
          <span>Pick Up Time</span>
          <span>13.24 PM</span>
        </div>
      </div>
    </div>
  );
};

export default BookingWidget;
