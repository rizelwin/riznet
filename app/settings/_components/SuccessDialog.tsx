"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { CheckCircle2, X, Home, ArrowLeft, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

interface SuccessDialogProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  description?: string;
  action?: string;
}

export function SuccessDialog({
  isOpen,
  onClose,
  title = "Changes Saved Successfully",
  description = "Your preferences have been updated",
  action = "Settings",
}: SuccessDialogProps) {
  const router = useRouter();

  useEffect(() => {
    if (!isOpen) return;

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    document.addEventListener("keydown", handleEscape);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "unset";
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleGoHome = () => {
    router.push("/");
  };

  const handleStayHere = () => {
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200"
        onClick={onClose}
      />

      <div className="relative w-full max-w-md bg-zinc-900 border border-zinc-800 rounded-2xl shadow-2xl animate-in zoom-in-95 fade-in duration-200">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-lg hover:bg-zinc-800 transition-colors text-zinc-400 hover:text-white"
        >
          <X className="w-5 h-5"/>
        </button>

        <div className="p-8 text-center">
          <div className="relative inline-flex items-center justify-center mb-6">
            <div className="absolute inset-0 bg-green-500/20 rounded-full blur-xl animate-pulse"/>
            <div className="relative p-4 rounded-full bg-gradient-to-br from-green-500 to-emerald-600 shadow-lg shadow-green-500/50">
              <CheckCircle2 className="w-12 h-12 text-white" strokeWidth={2.5}/>
            </div>
          </div>

          <h3 className="text-2xl font-bold text-white mb-2">
            {title}
          </h3>
          <p className="text-zinc-400 text-sm mb-2">
            {description}
          </p>
          <p className="text-xs text-zinc-500 mb-8">
            Your {action.toLowerCase()} have been saved successfully
          </p>

          <div className="space-y-3">
            <Button
              onClick={handleGoHome}
              className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white font-medium py-3"
            >
              <Home className="w-4 h-4 mr-2"/>
              Yes, Go to Homepage
            </Button>

            <Button
              onClick={handleStayHere}
              variant="outline"
              className="w-full border-zinc-700 hover:bg-zinc-800 text-zinc-300 font-medium py-3"
            >
              <ArrowLeft className="w-4 h-4 mr-2"/>
              No, Stay on Settings
            </Button>
          </div>

          <p className="text-xs text-zinc-600 mt-6">
            Press <kbd className="px-1.5 py-0.5 bg-zinc-800 rounded text-zinc-400">Esc</kbd> to close
          </p>
        </div>
      </div>
    </div>
  );
}