import { useState } from 'react';
import axios from 'axios';
import { toast } from 'react-hot-toast';
import { Upload, Film, Image, FileText, Tag, Loader2 } from 'lucide-react';
import Navbar from '../components/Navbar';

const AdminUploadPage = () => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('Movie');
  const [videoFile, setVideoFile] = useState(null);
  const [thumbnailFile, setThumbnailFile] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!videoFile) return toast.error('Please select a video file.');
    if (!thumbnailFile) return toast.error('Please select a thumbnail image.');

    setLoading(true);
    const formData = new FormData();
    formData.append('title', title);
    formData.append('description', description);
    formData.append('category', category);
    formData.append('videoFile', videoFile);
    formData.append('thumbnailFile', thumbnailFile);

    try {
      await axios.post('/api/v1/videos/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      toast.success('Upload successful!');
      setTitle('');
      setDescription('');
      setVideoFile(null);
      setThumbnailFile(null);
      // Reset file inputs
      document.querySelectorAll('input[type="file"]').forEach(input => input.value = '');
    } catch (error) {
      toast.error('Upload failed: ' + (error.response?.data?.message || error.message));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-vimo-bg min-h-screen text-white">
      <Navbar />
      <div className="max-w-2xl mx-auto px-6 pt-28 pb-16">
        {/* Header */}
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-8 h-8 rounded-lg bg-vimo-brand/10 flex items-center justify-center">
              <Upload className="size-4 text-vimo-brand" />
            </div>
            <h1 className="text-xl font-bold">Upload Content</h1>
          </div>
          <p className="text-sm text-vimo-secondary">Add new movies and TV shows to the platform.</p>
        </div>

        <form onSubmit={handleUpload} className="space-y-6">
          {/* Title */}
          <div>
            <label className="flex items-center gap-2 text-sm font-medium text-vimo-secondary mb-2">
              <FileText className="size-3.5" /> Title
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-4 py-3 bg-vimo-surface rounded-lg text-white text-sm border border-vimo-border focus:border-vimo-brand/40 focus:outline-none transition-vimo placeholder:text-vimo-muted"
              placeholder="e.g. Inception"
            />
          </div>

          {/* Description */}
          <div>
            <label className="flex items-center gap-2 text-sm font-medium text-vimo-secondary mb-2">
              <FileText className="size-3.5" /> Description
            </label>
            <textarea
              required
              rows="4"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-4 py-3 bg-vimo-surface rounded-lg text-white text-sm border border-vimo-border focus:border-vimo-brand/40 focus:outline-none transition-vimo placeholder:text-vimo-muted resize-none"
              placeholder="Brief description of the content..."
            />
          </div>

          {/* Category */}
          <div>
            <label className="flex items-center gap-2 text-sm font-medium text-vimo-secondary mb-2">
              <Tag className="size-3.5" /> Category
            </label>
            <div className="flex gap-2">
              {['Movie', 'TV'].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`px-5 py-2.5 rounded-lg text-sm font-medium transition-vimo ${
                    category === cat
                      ? 'bg-white text-vimo-bg'
                      : 'bg-vimo-surface text-vimo-secondary border border-vimo-border hover:border-vimo-secondary/30'
                  }`}
                >
                  {cat === 'TV' ? 'TV Show' : cat}
                </button>
              ))}
            </div>
          </div>

          {/* File uploads - side by side */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Thumbnail */}
            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-vimo-secondary mb-2">
                <Image className="size-3.5" /> Thumbnail
              </label>
              <label className="block cursor-pointer group">
                <div className="w-full p-6 bg-vimo-surface border border-dashed border-vimo-border rounded-lg text-center hover:border-vimo-brand/30 transition-vimo">
                  <Image className="size-8 text-vimo-muted mx-auto mb-2 group-hover:text-vimo-secondary transition-vimo" />
                  <p className="text-xs text-vimo-muted group-hover:text-vimo-secondary transition-vimo">
                    {thumbnailFile ? thumbnailFile.name : 'Click to select image'}
                  </p>
                  <p className="text-[10px] text-vimo-muted mt-1">JPG, PNG</p>
                </div>
                <input
                  type="file"
                  accept="image/*"
                  required
                  onChange={(e) => setThumbnailFile(e.target.files[0])}
                  className="hidden"
                />
              </label>
            </div>

            {/* Video */}
            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-vimo-secondary mb-2">
                <Film className="size-3.5" /> Video File
              </label>
              <label className="block cursor-pointer group">
                <div className="w-full p-6 bg-vimo-surface border border-dashed border-vimo-border rounded-lg text-center hover:border-vimo-brand/30 transition-vimo">
                  <Film className="size-8 text-vimo-muted mx-auto mb-2 group-hover:text-vimo-secondary transition-vimo" />
                  <p className="text-xs text-vimo-muted group-hover:text-vimo-secondary transition-vimo">
                    {videoFile ? videoFile.name : 'Click to select video'}
                  </p>
                  <p className="text-[10px] text-vimo-muted mt-1">MP4, M4V</p>
                </div>
                <input
                  type="file"
                  accept="video/mp4,video/x-m4v,video/*"
                  required
                  onChange={(e) => setVideoFile(e.target.files[0])}
                  className="hidden"
                />
              </label>
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className={`w-full py-3.5 mt-2 bg-vimo-brand hover:bg-vimo-brand-light text-white text-sm font-semibold rounded-lg transition-vimo flex justify-center items-center gap-2 ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            {loading ? (
              <>
                <Loader2 className="size-4 animate-spin" />
                Uploading...
              </>
            ) : (
              <>
                <Upload className="size-4" />
                Upload Content
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AdminUploadPage;
