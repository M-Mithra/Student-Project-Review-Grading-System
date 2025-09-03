import React, { useRef, useState } from 'react';
import './FileInput.css'; // Import the CSS file for styling
import { Button } from '@mui/material';

const FileInput = ({ file, setFile }) => {
  const fileInputRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleDragOver = (event) => {
    event.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (event) => {
    event.preventDefault();
    setIsDragging(false);
    setFile(event.dataTransfer.files[0]);
  };

  const handleBrowseClick = (event) => {
    fileInputRef.current.click();
  };

  return (
    <div
      className={`file-input-container ${isDragging ? 'drag-over' : ''}`}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      <input
        type="file"
        onChange={(event) => setFile(event.target.files[0])}
        ref={fileInputRef}
        className="file-input"
      />
      <div className="browse-text">
        {file ? file.name : isDragging ? 'Drop it!' : 'Drag and drop a file here, or click to browse'}
      </div>
      <Button onClick={handleBrowseClick}>
        Browse
      </Button>
    </div>
  );
};

export default FileInput;