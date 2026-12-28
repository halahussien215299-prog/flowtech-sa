'use client';

import React, { useState, useRef } from 'react';
import { UploadCloud, Camera, CheckCircle2, Loader2, X, Image as ImageIcon } from 'lucide-react';

interface ImageUploaderProps {
  label?: string;
  currentUrl?: string;
  onUploadComplete: (url: string) => void;
  className?: string;
  helperText?: string;
}

export default function ImageUploader({
  label = 'رفع صورة',
  currentUrl = '',
  onUploadComplete,
  className = '',
  helperText = 'يدعم الرفع المباشر من كاميرا الجوال، معرض الصور، أو جهاز الكمبيوتر (JPG, PNG, WEBP)',
}: ImageUploaderProps) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [preview, setPreview] = useState<string>(currentUrl);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const file = files[0];
    setUploading(true);
    setError(null);

    try {
      const formData = new FormData();
      formData.append('file', file);

      const res = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });

      const data = await res.json();
      if (data.success && data.url) {
        setPreview(data.url);
        onUploadComplete(data.url);
      } else {
        setError(data.error || 'فشل رفع الصورة');
      }
    } catch (err) {
      console.error(err);
      setError('تعذر رفع الصورة، تأكد من اتصالك بالإنترنت');
    } finally {
      setUploading(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  return (
    <div className={`space-y-2 ${className}`}>
      {label && <label className="block text-xs font-bold text-slate-700">{label}</label>}

      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
        {/* Thumbnail Preview if exists */}
        {(preview || currentUrl) && (
          <div className="relative w-20 h-20 rounded-xl overflow-hidden border border-slate-200 bg-slate-100 shrink-0 shadow-2xs group">
            <img
              src={preview || currentUrl}
              alt="Preview"
              className="w-full h-full object-cover"
             width={1200} height={800} loading="lazy" decoding="async" />
            <button
              type="button"
              onClick={() => {
                setPreview('');
                onUploadComplete('');
              }}
              title="إزالة الصورة"
              className="absolute top-1 right-1 p-1 rounded-full bg-red-600 text-white opacity-0 group-hover:opacity-100 transition shadow-xs"
            >
              <X className="w-3 h-3" />
            </button>
          </div>
        )}

        {/* Upload Trigger Button */}
        <div className="flex-1 space-y-1">
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            accept="image/*"
            className="hidden"
          />

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              disabled={uploading}
              className="px-4 py-2 bg-slate-100 hover:bg-[#075985] hover:text-white text-slate-800 text-xs font-bold rounded-xl transition shadow-2xs flex items-center gap-2 disabled:opacity-50"
            >
              {uploading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-[#075985]" />
                  <span>جارٍ رفع الصورة من جهازك...</span>
                </>
              ) : (
                <>
                  <Camera className="w-4 h-4" />
                  <span>رفع صورة من الجوال أو الكمبيوتر</span>
                </>
              )}
            </button>

            {preview && (
              <span className="text-[11px] text-emerald-800 font-semibold flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                تم الرفع
              </span>
            )}
          </div>

          {helperText && <p className="text-[10px] text-slate-400">{helperText}</p>}
          {error && <p className="text-[11px] text-red-500 font-medium">{error}</p>}
        </div>
      </div>
    </div>
  );
}
