// Scanner.jsx
import { Html5Qrcode } from "html5-qrcode";
import { useEffect, useRef } from "react";

export default function Scanner({ onScan, onReady, onError }) {
  const scannerRef = useRef(null);
  const startedRef = useRef(false);

  useEffect(() => {
    const scanner = new Html5Qrcode("reader-container");
    scannerRef.current = scanner;

    scanner
      .start(
        { facingMode: "environment" },
        {
          fps: 12,
          qrbox: (w) => ({ width: Math.min(w * 0.8, 300) }),
          aspectRatio: 1.7,
        },
        (decoded) => onScan(decoded),
        () => {}
      )
      .then(() => {
        startedRef.current = true;
        onReady?.(); // 🔓 UNLOCK FOOTER
      })
      .catch((err) => {
        console.error("Camera start error:", err);
        onError?.();
      });

    return () => {
      const scanner = scannerRef.current;
      if (!scanner) return;

      if (!startedRef.current) {
        scanner.clear().catch(() => {});
        return;
      }

      scanner
        .stop()
        .then(() => scanner.clear())
        .catch(() => {});
    };
  }, []);

  return (
    <div className="flex justify-center relative w-full">
      <div className="border-2 border-indigo-500 rounded-xl shadow-lg w-full max-w-md">
        <div
          id="reader-container"
          className="w-full bg-white rounded-xl overflow-hidden"
        />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 
          bg-black/50 text-white text-xs px-3 py-1 w-full text-center">
          Align Barcode Inside Box
        </div>
      </div>
    </div>
  );
}
