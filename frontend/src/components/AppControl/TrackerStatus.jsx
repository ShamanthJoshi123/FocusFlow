import { useEffect, useState } from "react";
import axios from "axios";

export default function TrackerStatus() {
  return (
    <div className="flex items-center justify-between bg-cardblue text-black m-4 p-4 rounded-md">
      <h3>▶️ Tracker Status:</h3>
      <button className="px-4 py-2 ml-2 bg-black hover:bg-gray-800 text-white rounded-md">
        ON ✅/ OFF ❌
      </button>
    </div>
  );
}
