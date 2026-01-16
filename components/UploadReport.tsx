
import React, { useState, useRef } from 'react';
import { Upload, X, FileText, Loader2, CheckCircle2 } from 'lucide-react';

interface UploadReportProps {
  onUpload: (file: File) => Promise<void>;
  onCancel: () => void;
}

const UploadReport: React.FC<UploadReportProps> = ({ onUpload, onCancel }) => {
  const [file, setFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleStartUpload = async () => {
    if (!file) return;
    setIsUploading(true);
    
    // Simulating progress
    const interval = setInterval(() => {
      setUploadProgress(prev => (prev < 90 ? prev + 10 : prev));
    }, 200);

    try {
      await onUpload(file);
      setUploadProgress(100);
      setTimeout(() => onCancel(), 1000);
    } catch (err) {
      console.error(err);
      setIsUploading(false);
      setUploadProgress(0);
      alert("Upload failed. Please try again.");
    } finally {
      clearInterval(interval);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900">Upload Report</h2>
        <button onClick={onCancel} className="text-gray-400 hover:text-gray-600">
          <X size={24} />
        </button>
      </div>

      <div 
        onClick={() => !isUploading && fileInputRef.current?.click()}
        className={`relative border-2 border-dashed rounded-3xl p-12 text-center transition-all cursor-pointer ${
          file ? 'border-blue-500 bg-blue-50' : 'border-gray-200 hover:border-blue-400 bg-white'
        } ${isUploading ? 'opacity-50 pointer-events-none' : ''}`}
      >
        <input 
          type="file" 
          ref={fileInputRef} 
          onChange={handleFileChange} 
          className="hidden" 
          accept="application/pdf" 
        />
        
        <div className="flex flex-col items-center">
          {file ? (
            <div className="space-y-2">
              <div className="bg-blue-600 p-4 rounded-2xl inline-block shadow-lg shadow-blue-200">
                <FileText className="text-white" size={32} />
              </div>
              <p className="font-bold text-gray-900 truncate max-w-[200px]">{file.name}</p>
              <p className="text-xs text-blue-600 font-medium">Ready to scan</p>
            </div>
          ) : (
            <div className="space-y-2">
              <div className="bg-gray-100 p-4 rounded-2xl inline-block">
                <Upload className="text-gray-400" size={32} />
              </div>
              <p className="font-bold text-gray-900">Select Lab PDF</p>
              <p className="text-xs text-gray-400">PDF documents only</p>
            </div>
          )}
        </div>
      </div>

      {file && !isUploading && (
        <button 
          onClick={handleStartUpload}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-2xl font-bold shadow-xl shadow-blue-100 transition-all active:scale-[0.98]"
        >
          Begin AI Analysis
        </button>
      )}

      {isUploading && (
        <div className="space-y-4">
          <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
            <div 
              className="bg-blue-600 h-full transition-all duration-300"
              style={{ width: `${uploadProgress}%` }}
            />
          </div>
          <div className="flex items-center justify-center gap-2 text-blue-600 font-semibold">
            {uploadProgress < 100 ? (
              <>
                <Loader2 className="animate-spin" size={18} />
                <span>AI is extracting data...</span>
              </>
            ) : (
              <>
                <CheckCircle2 size={18} />
                <span>Extraction complete!</span>
              </>
            )}
          </div>
        </div>
      )}

      <div className="bg-slate-100 p-4 rounded-2xl text-[11px] text-gray-500 leading-relaxed">
        <p className="font-bold text-gray-700 mb-1">Your privacy is our priority</p>
        Documents are stored securely using HIPAA-compliant practices. Your data is encrypted and never sold to third parties. Analysis is performed using private AI instances.
      </div>
    </div>
  );
};

export default UploadReport;
