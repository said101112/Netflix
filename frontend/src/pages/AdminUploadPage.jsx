import { useState } from 'react';
import axios from 'axios';
import { toast } from 'react-hot-toast';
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
    if (!videoFile) return toast.error('Veuillez sélectionner un fichier vidéo.');
    if (!thumbnailFile) return toast.error('Veuillez sélectionner une image miniature.');
    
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
      toast.success('Vidéo et Miniature uploadées avec succès !');
      setTitle('');
      setDescription('');
      setVideoFile(null);
      setThumbnailFile(null);
    } catch (error) {
      toast.error('Erreur lors de l\'upload : ' + (error.response?.data?.message || error.message));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-black min-h-screen text-white">
      <Navbar />
      <div className="max-w-xl mx-auto mt-20 p-8 bg-zinc-900 rounded-lg shadow-2xl relative z-10 w-full mb-10">
        <h1 className="text-3xl font-bold mb-6 text-center text-red-600">Admin Panel - Upload</h1>
        
        <form onSubmit={handleUpload} className="space-y-6">
          <div>
            <label className="block text-sm font-medium mb-2">Titre du film ou de la série</label>
            <input 
              type="text" 
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-4 py-3 bg-zinc-800 border border-zinc-700 rounded text-white focus:ring focus:ring-red-500 outline-none" 
              placeholder="Ex: Inception" 
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-2">Description</label>
            <textarea 
              required
              rows="4"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-4 py-3 bg-zinc-800 border border-zinc-700 rounded text-white focus:ring focus:ring-red-500 outline-none" 
              placeholder="Un voleur qui s'infiltre dans les rêves..." 
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-2">Catégorie</label>
            <select 
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full px-4 py-3 bg-zinc-800 border border-zinc-700 rounded text-white focus:ring focus:ring-red-500 outline-none"
            >
              <option value="Movie">Movie</option>
              <option value="TV">TV Show</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-2">Image Thumbnail (.jpg, .png)</label>
            <input 
              type="file" 
              accept="image/*"
              required
              onChange={(e) => setThumbnailFile(e.target.files[0])}
              className="w-full text-zinc-400 file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:bg-red-600 file:text-white file:font-semibold hover:file:bg-red-700 cursor-pointer border border-zinc-700 p-2 rounded" 
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Fichier Vidéo (.mp4)</label>
            <input 
              type="file" 
              accept="video/mp4,video/x-m4v,video/*"
              required
              onChange={(e) => setVideoFile(e.target.files[0])}
              className="w-full text-zinc-400 file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:bg-red-600 file:text-white file:font-semibold hover:file:bg-red-700 cursor-pointer border border-zinc-700 p-2 rounded" 
            />
          </div>
          
          <button 
            type="submit" 
            disabled={loading}
            className={`w-full py-4 mt-4 bg-red-600 hover:bg-red-700 text-white font-bold rounded flex justify-center items-center ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            {loading ? 'Upload en cours (veuillez patienter)...' : 'Ajouter le Film / Série'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AdminUploadPage;
