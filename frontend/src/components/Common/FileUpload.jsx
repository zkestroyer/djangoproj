import React, { useState, useRef } from 'react';
import { MdCloudUpload, MdClose, MdInsertDriveFile } from 'react-icons/md';
import './FileUpload.css';

const FileUpload = ({ onFilesSelected, maxFiles = 5, maxSize = 100 * 1024 * 1024 }) => {
  const [dragActive, setDragActive] = useState(false);
  const [files, setFiles] = useState([]);
  const inputRef = useRef(null);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') setDragActive(true);
    else if (e.type === 'dragleave') setDragActive(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFiles(Array.from(e.dataTransfer.files));
    }
  };

  const handleChange = (e) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      processFiles(Array.from(e.target.files));
    }
  };

  const processFiles = (newFiles) => {
    const validFiles = newFiles.filter(file => file.size <= maxSize);
    const updatedFiles = [...files, ...validFiles].slice(0, maxFiles);
    setFiles(updatedFiles);
    if (onFilesSelected) onFilesSelected(updatedFiles);
  };

  const removeFile = (index) => {
    const updated = files.filter((_, i) => i !== index);
    setFiles(updated);
    if (onFilesSelected) onFilesSelected(updated);
  };

  return (
    <div className="file-upload-wrapper">
      <div 
        className={`drop-zone ${dragActive ? 'active' : ''}`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        onClick={() => inputRef.current?.click()}
      >
        <input 
          ref={inputRef}
          type="file" 
          multiple 
          onChange={handleChange} 
          style={{ display: 'none' }} 
        />
        <MdCloudUpload className="upload-icon" />
        <p className="upload-text">Drag & drop files here, or click to select files</p>
        <p className="upload-subtext">Max size: 100MB</p>
      </div>
      
      {files.length > 0 && (
        <div className="file-list">
          {files.map((file, idx) => (
            <div key={idx} className="file-item slideInUp">
              <MdInsertDriveFile className="file-icon" />
              <div className="file-info">
                <span className="file-name">{file.name}</span>
                <span className="file-size">{(file.size / 1024 / 1024).toFixed(2)} MB</span>
              </div>
              <button className="remove-file-btn" onClick={(e) => { e.stopPropagation(); removeFile(idx); }}>
                <MdClose />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default FileUpload;
