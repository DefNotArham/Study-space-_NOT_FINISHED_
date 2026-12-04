import { useNavigate } from "react-router-dom";
import { AlertTriangle, ArrowLeft, RefreshCw } from "lucide-react";

export default function RoomErrorPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#120C09] flex items-center justify-center px-4">
      <div className="w-full max-w-md text-center">
        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-red-500/10">
          <AlertTriangle size={38} className="text-red-400" />
        </div>

        <h1 className="mb-3 text-3xl font-bold text-[#F3E9DC]">
          Unable to Enter Room
        </h1>

        <p className="mb-8 text-sm leading-6 text-[#A99B8C]">
          Something went wrong while trying to enter this study room. The room
          may no longer exist, or you may not have permission to access it.
        </p>

        <div className="flex flex-col gap-3">
          <button
            onClick={() => navigate(-1)}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#3A2C22] px-5 py-3 font-medium text-[#F3E9DC] transition hover:bg-[#1D1611] cursor-pointer"
          >
            <RefreshCw size={17} />
            Try Again
          </button>
        </div>

        <p className="mt-8 text-xs text-[#76685C]">
          If this problem continues, please try again later.
        </p>
      </div>
    </div>
  );
}
