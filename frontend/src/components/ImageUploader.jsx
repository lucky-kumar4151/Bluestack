import { useState } from 'react';
import { Button, Box, Typography, CircularProgress } from '@mui/material';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';

const ImageUploader = ({ onUpload, label, currentImage, accept = 'image/*' }) => {
  const [uploading, setUploading] = useState(false);
  const [preview, setPreview] = useState(currentImage || null);

  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Create preview
    const reader = new FileReader();
    reader.onloadend = () => {
      setPreview(reader.result);
    };
    reader.readAsDataURL(file);

    // Upload file
    setUploading(true);
    try {
      await onUpload(file);
    } catch (error) {
      console.error('Upload error:', error);
    } finally {
      setUploading(false);
    }
  };

  return (
    <Box>
      <input
        accept={accept}
        style={{ display: 'none' }}
        id={`upload-${label}`}
        type="file"
        onChange={handleFileChange}
        disabled={uploading}
      />
      <label htmlFor={`upload-${label}`}>
        <Button
          variant="outlined"
          component="span"
          startIcon={<CloudUploadIcon />}
          disabled={uploading}
          fullWidth
        >
          {uploading ? <CircularProgress size={20} /> : `Upload ${label}`}
        </Button>
      </label>
      {preview && (
        <Box mt={2}>
          <img
            src={preview}
            alt={label}
            style={{
              width: '100%',
              maxHeight: '200px',
              objectFit: 'cover',
              borderRadius: '8px',
            }}
          />
        </Box>
      )}
    </Box>
  );
};

export default ImageUploader;

