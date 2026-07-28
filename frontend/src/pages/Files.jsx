import React, { useState, useEffect, useRef } from 'react';
import { MdSearch, MdFolder, MdInsertDriveFile, MdMoreVert, MdCloudUpload, MdDownload, MdDelete } from 'react-icons/md';
import { toast } from 'react-hot-toast';
import Button from '../components/Common/Button';
import LoadingSkeleton from '../components/Common/LoadingSkeleton';
import { getAttachments, uploadAttachment, deleteAttachment } from '../api/attachments';
import './Files.css';

const Files = () => {
  const [viewMode, setViewMode] = useState('grid');
  const [search, setSearch] = useState('');

  const folders = [
    { id: 1, name: 'Project Alpha Docs', files: 12, size: '2.4 MB' },
    { id: 2, name: 'Design Assets', files: 45, size: '150 MB' },
    { id: 3, name: 'Invoices', files: 8, size: '1.2 MB' },
  ];

  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef(null);

  useEffect(() => {
    fetchFiles();
  }, []);

  const fetchFiles = async () => {
    try {
      setLoading(true);
      const res = await getAttachments();
      setFiles(res.data.results || res.data);
    } catch (err) {
      toast.error('Failed to load files');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleFileUpload = async (e) => {
    const selectedFile = e.target.files[0];
    if (!selectedFile) return;
    
    // File size validation (100MB max)
    if (selectedFile.size > 100 * 1024 * 1024) {
      toast.error('File exceeds 100MB limit');
      return;
    }

    const formData = new FormData();
    formData.append('file', selectedFile);

    try {
      setUploading(true);
      await uploadAttachment(formData);
      toast.success('File uploaded successfully');
      fetchFiles();
    } catch (err) {
      toast.error('Failed to upload file');
      console.error(err);
    } finally {
      setUploading(false);
      // Reset input
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this file?')) {
      try {
        await deleteAttachment(id);
        toast.success('File deleted');
        fetchFiles();
      } catch (err) {
        toast.error('Failed to delete file');
      }
    }
  };

  const formatSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const filteredFiles = files.filter(f => f.filename.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="page-layout">
      <div className="page-header-row">
        <div>
          <h1 className="page-title">Files</h1>
          <p className="page-subtitle">Manage your project documents and assets</p>
        </div>
        <div>
          <input 
            type="file" 
            ref={fileInputRef} 
            style={{ display: 'none' }} 
            onChange={handleFileUpload} 
          />
          <Button 
            variant="primary" 
            icon={<MdCloudUpload />} 
            onClick={() => fileInputRef.current?.click()}
            disabled={uploading}
          >
            {uploading ? 'Uploading...' : 'Upload File'}
          </Button>
        </div>
      </div>

      <div className="files-toolbar glass">
        <div className="search-bar">
          <MdSearch className="search-icon" />
          <input 
            type="text" 
            placeholder="Search files and folders..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="files-content">
        <h3 className="section-title">Folders</h3>
        <div className="folders-grid">
          {folders.map(folder => (
            <div key={folder.id} className="folder-card glass">
              <div className="folder-icon-wrapper">
                <MdFolder className="folder-icon" />
              </div>
              <div className="folder-info">
                <h4>{folder.name}</h4>
                <span>{folder.files} files • {folder.size}</span>
              </div>
              <button className="icon-btn"><MdMoreVert /></button>
            </div>
          ))}
        </div>

        <h3 className="section-title" style={{ marginTop: '2rem' }}>All Files</h3>
        {loading ? (
          <div className="files-grid">
             {Array(4).fill().map((_, i) => <LoadingSkeleton key={i} variant="card" />)}
          </div>
        ) : (
          <div className="files-grid">
            {filteredFiles.length === 0 ? (
              <div className="placeholder-view" style={{ gridColumn: '1 / -1' }}>
                <p>No files found.</p>
              </div>
            ) : (
              filteredFiles.map(file => (
                <div key={file.id} className="file-card glass">
                  <div className="file-preview">
                    {file.file_type === 'png' || file.file_type === 'jpg' || file.file_type === 'jpeg' ? (
                       <img src={file.file} alt={file.filename} style={{width: '100%', height: '100%', objectFit: 'cover', borderRadius: '4px'}} />
                    ) : (
                       <MdInsertDriveFile className="file-type-icon" />
                    )}
                  </div>
                  <div className="file-details">
                    <div className="file-info-text">
                      <h4 title={file.filename}>{file.filename.length > 20 ? file.filename.substring(0, 20) + '...' : file.filename}</h4>
                      <span>{formatSize(file.size)} • {new Date(file.created_at).toLocaleDateString()}</span>
                    </div>
                    <div className="file-actions">
                      <a href={file.file} target="_blank" rel="noopener noreferrer" className="icon-btn" title="Download">
                        <MdDownload />
                      </a>
                      <button className="icon-btn" style={{color: 'var(--danger)'}} onClick={() => handleDelete(file.id)} title="Delete">
                        <MdDelete />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Files;
