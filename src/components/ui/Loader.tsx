import React from "react";
import { Loader as Load } from "lucide-react";

const Loader = () => {
  return (
    <div>
      <div className="flex justify-center py-12">
        <Load className="w-8 h-8 animate-spin text-primary" />
      </div>
    </div>
  );
};

export default Loader;
