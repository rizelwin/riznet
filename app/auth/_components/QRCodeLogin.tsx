"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowLeft } from "lucide-react";
import { motion } from "framer-motion";

interface Props {
  onBack?: () => void;
}

export function QRCodeLogin({ onBack }: Props) {
  const [qrCodeUrl, setQrCodeUrl] = useState("");
  const [timestamp, setTimestamp] = useState(Date.now());
  const [expiresIn, setExpiresIn] = useState(300);
  const [isExpired, setIsExpired] = useState(false);

  useEffect(() => {
    setIsExpired(false);
    setExpiresIn(300);
    
    const qrData = encodeURIComponent(
      `${typeof window !== 'undefined' ? window.location.origin : ''}/login?method=qr&ts=${timestamp}`
    );
    const url = `https://api.qrserver.com/v1/create-qr-code/?size=240x240&data=${qrData}&bgcolor=ffffff&color=000000&margin=2`;
    setQrCodeUrl(url);
  }, [timestamp]);

  useEffect(() => {
    if (isExpired) return;
    
    const timer = setInterval(() => {
      setExpiresIn((prev) => {
        if (prev <= 1) {
          setIsExpired(true);
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    
    return () => clearInterval(timer);
  }, [isExpired]);

  const handleRefresh = () => {
    if (isExpired) return;
    setTimestamp(Date.now());
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="flex flex-col items-center w-full max-w-sm mx-auto">
      <div className="w-full mb-6">
        <div className="relative bg-[#2f3136] rounded-2xl p-8 border border-gray-600">
          <div className="relative w-full aspect-square max-w-[200px] mx-auto">
            <div className="absolute inset-0 bg-white rounded-lg overflow-hidden">
              <Image
                src={qrCodeUrl}
                alt="QR Code"
                fill
                className="object-contain"
                unoptimized
              />
            </div>

            {isExpired && (
              <div className="absolute inset-0 flex items-center justify-center bg-black/80 rounded-lg">
                <div className="text-center">
                  <p className="text-white text-xs font-medium mb-2">Expired</p>
                  <button
                    onClick={handleRefresh}
                    className="px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold rounded transition-colors"
                  >
                    Refresh
                  </button>
                </div>
              </div>
            )}
          </div>

          <div className="absolute top-4 left-4 w-6 h-6 border-t-2 border-l-2 border-gray-500 rounded-tl-lg"></div>
          <div className="absolute top-4 right-4 w-6 h-6 border-t-2 border-r-2 border-gray-500 rounded-tr-lg"></div>
          <div className="absolute bottom-4 left-4 w-6 h-6 border-b-2 border-l-2 border-gray-500 rounded-bl-lg"></div>
          <div className="absolute bottom-4 right-4 w-6 h-6 border-b-2 border-r-2 border-gray-500 rounded-br-lg"></div>
        </div>

        {!isExpired && (
          <div className="text-center mt-4">
            <p className="text-xs text-gray-400">
              Expires in <span className="text-white font-mono font-semibold">{formatTime(expiresIn)}</span>
            </p>
          </div>
        )}
      </div>

      <div className="w-full space-y-2 mb-6">
        <div className="flex items-start gap-2">
          <span className="flex-shrink-0 w-5 h-5 text-gray-400 text-xs font-semibold">1.</span>
          <p className="text-xs text-gray-400">
            Scan with your mobile device's camera
          </p>
        </div>
        <div className="flex items-start gap-2">
          <span className="flex-shrink-0 w-5 h-5 text-gray-400 text-xs font-semibold">2.</span>
          <p className="text-xs text-gray-400">
            Confirm login or sign up
          </p>
        </div>
      </div>

      {onBack && (
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors mb-4"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to login
        </button>
      )}

      <div className="text-center">
        <p className="text-sm text-gray-400">
          Don't have an account?{" "}
          <button className="text-red-500 hover:text-red-400 font-semibold transition-colors">
            Sign up
          </button>
        </p>
      </div>
    </div>
  );
}