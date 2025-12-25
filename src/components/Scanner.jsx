// Scanner.jsx
import { BrowserMultiFormatReader } from "@zxing/browser";
import { BarcodeFormat, DecodeHintType } from "@zxing/library";
import { useEffect, useRef } from "react";

export default function Scanner({ onScan, onReady, onError }) {
  const videoRef = useRef(null);
  const controlsRef = useRef(null);

  useEffect(() => {
    const reader = new BrowserMultiFormatReader();

    const hints = new Map();
    hints.set(DecodeHintType.POSSIBLE_FORMATS, [
      BarcodeFormat.EAN_13, // ISBN
      BarcodeFormat.QR_CODE,
    ]);
    reader.setHints(hints);

    reader
      .decodeFromVideoDevice(
        undefined,
        videoRef.current,
        (result) => {
          if (result) {
            onScan(result.getText());

            // 🔴 STOP SCANNING PROPERLY
            controlsRef.current?.stop();
          }
        }
      )
      .then((controls) => {
        // ✅ THIS IS CRITICAL
        controlsRef.current = controls;
        onReady?.();
      })
      .catch((err) => {
        console.error("Camera start error:", err);
        onError?.();
      });

    return () => {
      // 🔴 STOP ZXING CAMERA PIPELINE
      controlsRef.current?.stop();
      controlsRef.current = null;

      // 🔴 HARD STOP MEDIA STREAM (safety)
      const video = videoRef.current;
      if (video?.srcObject) {
        video.srcObject.getTracks().forEach((t) => t.stop());
        video.srcObject = null;
      }
    };
  }, []);

  return (
    <div className="flex justify-center relative w-full">
      <div className="border-2 border-indigo-500 rounded-xl shadow-lg w-full max-w-md">
        <video
          ref={videoRef}
          className="w-full bg-white rounded-xl overflow-hidden"
          muted
          playsInline
        />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 bg-black/50 text-white text-xs px-3 py-1 w-full text-center">
          Align Barcode Inside Box
        </div>
      </div>
    </div>
  );
}
