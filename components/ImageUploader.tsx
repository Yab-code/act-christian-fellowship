"use client";

import React, { useState, useRef } from "react";
import {
  MdCloudUpload,
  MdDelete,
  MdImage,
  MdCheckCircle,
  MdLink,
} from "react-icons/md";
import { uploadLocalPhoto } from "@/lib/upload";
import { useLanguage } from "@/lib/context/LanguageContext";

interface ImageUploaderProps {
  value: string;
  onChange: (url: string) => void;
  folder?: string;
  label?: string;
  helpText?: string;
  disabled?: boolean;
}

export default function ImageUploader({
  value,
  onChange,
  folder = "uploads",
  label,
  helpText,
  disabled = false,
}: ImageUploaderProps) {
  const { language } = useLanguage();
  const isAmh = language === "am";

  const [uploading, setUploading] = useState(false);
  const [showUrlInput, setShowUrlInput] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = async (file: File) => {
    if (!file.type.startsWith("image/")) {
      alert(isAmh ? "እባክዎ ትክክለኛ የፎቶ ፋይል ይምረጡ (JPG, PNG, WebP)" : "Please select a valid image file (JPG, PNG, WebP)");
      return;
    }

    setUploading(true);
    try {
      const url = await uploadLocalPhoto(file, folder);
      onChange(url);
    } catch (err) {
      console.error("Upload error:", err);
      alert(isAmh ? "ፎቶውን መጫን አልተቻለም። እባክዎ በድጋሚ ይሞክሩ።" : "Failed to process photo. Please try again.");
    } finally {
      setUploading(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileSelect(e.dataTransfer.files[0]);
    }
  };

  return (
    <div className="space-y-2">
      {label && (
        <div className="flex items-center justify-between">
          <label className="font-bold text-xs text-on-surface block">{label}</label>
          <button
            type="button"
            onClick={() => setShowUrlInput(!showUrlInput)}
            className="text-[11px] text-secondary hover:underline flex items-center gap-1"
          >
            <MdLink className="text-[14px]" />
            <span>{showUrlInput ? (isAmh ? "ፎቶ ይጫኑ" : "Upload File") : (isAmh ? "በሊንክ አስገባ" : "Paste URL")}</span>
          </button>
        </div>
      )}

      {showUrlInput ? (
        <div className="space-y-1">
          <input
            type="url"
            value={value}
            disabled={disabled}
            onChange={(e) => onChange(e.target.value)}
            placeholder="https://..."
            className="w-full px-3.5 py-2 rounded-xl bg-surface-container-low border border-surface-container-high text-xs text-on-surface focus:outline-none focus:ring-1 focus:ring-secondary disabled:opacity-60"
          />
        </div>
      ) : value ? (
        <div className="relative rounded-2xl overflow-hidden border border-surface-container-high bg-surface-container-lowest p-2 flex items-center gap-3">
          <div className="w-16 h-16 rounded-xl bg-surface-container overflow-hidden shrink-0">
            <img
              src={value}
              alt="Uploaded Preview"
              className="w-full h-full object-cover"
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).src =
                  "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=800&q=80";
              }}
            />
          </div>
          <div className="flex-1 min-w-0 text-xs">
            <div className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400 font-bold">
              <MdCheckCircle className="text-[16px]" />
              <span>{isAmh ? "ፎቶ ተጭኗል" : "Photo Selected"}</span>
            </div>
            <p className="text-[11px] text-on-surface-variant truncate mt-0.5 max-w-[200px] sm:max-w-xs">
              {value.startsWith("data:") ? "Local Device Photo" : value}
            </p>
          </div>
          {!disabled && (
            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="px-2.5 py-1.5 rounded-lg bg-surface-container hover:bg-surface-container-high text-on-surface text-[11px] font-semibold transition-colors cursor-pointer"
              >
                {isAmh ? "ቀይር" : "Replace"}
              </button>
              <button
                type="button"
                onClick={() => onChange("")}
                className="p-1.5 rounded-lg text-on-surface-variant hover:text-error hover:bg-error-container/30 transition-colors cursor-pointer"
                title={isAmh ? "አስወግድ" : "Remove"}
              >
                <MdDelete className="text-[18px]" />
              </button>
            </div>
          )}
        </div>
      ) : (
        <div
          onDragOver={(e) => {
            if (disabled) return;
            e.preventDefault();
            setDragOver(true);
          }}
          onDragLeave={() => setDragOver(false)}
          onDrop={(e) => {
            if (disabled) return;
            handleDrop(e);
          }}
          onClick={() => {
            if (!disabled) fileInputRef.current?.click();
          }}
          className={`border-2 border-dashed rounded-2xl p-5 text-center transition-all ${
            disabled ? "opacity-60 cursor-not-allowed border-surface-container-high bg-surface-container-low/30" :
            dragOver
              ? "border-secondary bg-secondary/5 cursor-pointer"
              : "border-surface-container-high hover:border-secondary/50 bg-surface-container-low/50 hover:bg-surface-container-low cursor-pointer"
          }`}
        >
          {uploading ? (
            <div className="py-3 flex flex-col items-center gap-2">
              <div className="w-6 h-6 border-2 border-secondary border-t-transparent rounded-full animate-spin"></div>
              <span className="text-xs text-on-surface font-semibold">
                {isAmh ? "ፎቶው እየተጫነ ነው..." : "Processing & Uploading Photo..."}
              </span>
            </div>
          ) : (
            <div className="py-2 flex flex-col items-center gap-1.5 text-on-surface-variant">
              <div className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center text-secondary">
                <MdCloudUpload className="text-[22px]" />
              </div>
              <p className="text-xs font-bold text-on-surface">
                {isAmh ? "ፎቶ ለመጫን እዚህ ይጫኑ ወይም ይጎትቱ" : "Click to select photo from device or drag & drop"}
              </p>
              <span className="text-[11px] text-on-surface-variant">
                PNG, JPG, JPEG, WebP, GIF (up to 10MB)
              </span>
            </div>
          )}
        </div>
      )}

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => {
          if (e.target.files && e.target.files[0]) {
            handleFileSelect(e.target.files[0]);
          }
        }}
      />

      {helpText && !value && (
        <p className="text-[10px] text-on-surface-variant">{helpText}</p>
      )}
    </div>
  );
}
