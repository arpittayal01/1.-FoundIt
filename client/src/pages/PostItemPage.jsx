// client/src/pages/PostItemPage.jsx
// Complete file — replace your existing one entirely

import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import toast from 'react-hot-toast';

const categories = ['Electronics', 'Clothing', 'Books', 'Accessories', 'Other'];

const InputField = ({ label, children }) => (
  <div>
    <label className="form-label">{label}</label>
    {children}
  </div>
);

const inputClass = "form-control";

const PostItemPage = () => {
  const [formData, setFormData] = useState({
    title: '', description: '', category: '',
    type: '', location: '', date: '',
  });
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // Cleanup object URL on unmount to prevent memory leak
  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview);
    };
  }, [preview]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      toast.error('Image must be under 5MB');
      e.target.value = '';
      return;
    }

    setImage(file);
    setPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const data = new FormData();
      data.append('title', formData.title);
      data.append('description', formData.description);
      data.append('category', formData.category);
      data.append('type', formData.type);
      data.append('location', formData.location);
      data.append('date', formData.date);
      if (image) data.append('image', image);

      await api.post('/items', data);

      toast.success('Item posted successfully!');
      navigate('/my-posts');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="post-page animate-fade-up">
      <header className="page-heading">
        <span className="section-eyebrow">Campus listings</span>
        <h1>
          Report an Item
        </h1>
        <p>Share the details so your campus community can help.</p>
      </header>

      <div className="post-form-card surface-card">
        <form onSubmit={handleSubmit} className="post-form">

          {/* Type Toggle */}
          <div>
            <label className="form-label">Item type</label>
            <div className="post-type-options">
              {['lost', 'found'].map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setFormData({ ...formData, type: t })}
                  className={`post-type-option${formData.type === t ? ' is-selected' : ''}`}
                >
                  {t === 'lost' ? 'Lost item' : 'Found item'}
                </button>
              ))}
            </div>
            {!formData.type && (
              <p className="form-hint">Choose whether the item is lost or found.</p>
            )}
          </div>

          <InputField label="Title">
            <input type="text" name="title" value={formData.title}
              onChange={handleChange} required
              placeholder="e.g. Black leather wallet"
              className={inputClass} />
          </InputField>

          <InputField label="Description">
            <textarea name="description" value={formData.description}
              onChange={handleChange} required rows={3}
              placeholder="Describe the item in detail — color, brand, distinctive features..."
              className={`${inputClass} resize-none`} />
          </InputField>

          <InputField label="Category">
            <select name="category" value={formData.category}
              onChange={handleChange} required className={inputClass}>
              <option value="">Select a category</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </InputField>

          <InputField label="Location">
            <input type="text" name="location" value={formData.location}
              onChange={handleChange} required
              placeholder="e.g. Main Library, Block B Canteen"
              className={inputClass} />
          </InputField>

          <InputField label="Date">
            <input type="date" name="date" value={formData.date}
              onChange={handleChange} required className={inputClass} />
          </InputField>

          {/* Image Upload */}
          <div>
            <label className="form-label">
              Photo <span className="form-label-note">(optional · max 5MB)</span>
            </label>
            <label className="block w-full cursor-pointer">
              <div className={`post-upload${preview ? ' has-preview' : ''}`}>
                {preview ? (
                  <div className="relative">
                    <img src={preview} alt="Preview"
                      className="w-full h-48 object-cover rounded-xl" />
                    <div className="post-upload-overlay">
                      <span className="post-upload-change">
                        Change photo
                      </span>
                    </div>
                  </div>
                ) : (
                  <div className="post-upload-prompt">
                    <div className="post-upload-icon">
                      <svg aria-hidden="true" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <p className="post-upload-title">Click to upload a photo</p>
                    <p className="post-upload-hint">JPG, PNG, WEBP up to 5MB</p>
                  </div>
                )}
              </div>
              <input type="file" accept="image/*"
                onChange={handleImageChange} className="hidden" />
            </label>
          </div>

          <button
            type="submit"
            disabled={loading || !formData.type}
            className="btn-primary post-submit disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                </svg>
                Posting...
              </span>
            ) : 'Post Item'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default PostItemPage;