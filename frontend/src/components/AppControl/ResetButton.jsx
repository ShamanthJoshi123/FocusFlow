import { useState } from "react";

export default function ResetButton() {
  return (
    <div className="flex justify-end p-4">
      <button className="px-4 py-2 bg-red-600 text-white rounded-xl hover:bg-red-700 disabled:opacity-50">
        Reset All Settings
      </button>
    </div>
  );
}
