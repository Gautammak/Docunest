import { useRef } from 'react';
import { Image, File, Upload, X } from 'lucide-react';

export default function FileUpload({
  label,
  value, // either the preview image url (image type) or file name (file type)
  onChange,
  onClear,
  type = 'file', // 'image' | 'file'
  accept,
  error,
  maxSizeLabel,
  disabled = false,
}) {
  const inputRef = useRef(null);

  const handleClick = () => {
    if (!disabled) {
      inputRef.current?.click();
    }
  };

  const isImage = type === 'image';

  return (
    <div className="space-y-1.5">
      {label && <label className="block text-sm font-medium text-slate-300">{label}</label>}

      {value ? (
        isImage ? (
          <div className="relative group">
            <img
              src={value}
              alt="Preview"
              className="w-full h-40 object-cover rounded-lg border border-white/10"
            />
            <button
              type="button"
              disabled={disabled}
              onClick={onClear}
              className="absolute top-2 right-2 p-1.5 bg-black/60 text-white rounded-lg opacity-0 group-hover:opacity-100 transition disabled:opacity-50"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-3 p-3 bg-white/5 border border-white/10 rounded-lg">
            <File className="w-5 h-5 text-blue-400 shrink-0" />
            <span className="text-sm text-slate-300 flex-1 truncate">{value}</span>
            <button
              type="button"
              disabled={disabled}
              onClick={onClear}
              className="p-1 text-slate-400 hover:text-red-400 transition disabled:opacity-50"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )
      ) : (
        <button
          type="button"
          disabled={disabled}
          onClick={handleClick}
          className={`w-full flex flex-col items-center gap-2 py-6 border border-dashed border-white/20 rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed ${
            isImage
              ? 'text-slate-400 hover:border-emerald-500/50 hover:text-emerald-400'
              : 'text-slate-400 hover:border-blue-500/50 hover:text-blue-400'
          }`}
        >
          {isImage ? <Image className="w-6 h-6" /> : <Upload className="w-6 h-6" />}
          <span className="text-sm font-medium">
            {isImage ? 'Click to upload image' : 'Click to upload file'}
          </span>
          {maxSizeLabel && <span className="text-xs text-slate-500">{maxSizeLabel}</span>}
        </button>
      )}

      <input
        ref={inputRef}
        type="file"
        accept={accept}
        onChange={onChange}
        disabled={disabled}
        className="hidden"
      />

      {error && <p className="mt-1 text-xs text-red-400">{error}</p>}
    </div>
  );
}
