import { useState, useRef } from 'react';
import { useDocuments } from '../../context/DocumentContext';
import {
    DOCUMENT_CATEGORIES,
    DOCUMENT_LIMITS,
    DOCUMENT_STATUSES,
    DOCUMENT_STATUS_CONFIG,
    API_ORIGIN,
} from '../../constants';
import { validateDocumentForm } from '../../validations/document.validation';
import { Plus, Search, SlidersHorizontal, FileText, Trash2, Edit3, Eye, File, ArrowUpDown, Download, Loader, RefreshCw, } from 'lucide-react';
import Modal from '../../components/Modal';
import ConfirmModal from '../../components/ConfirmModal';
import Pagination from '../../components/Pagination';
import Input from '../../components/Input';
import Select from '../../components/Select';
import Textarea from '../../components/Textarea';
import FileUpload from '../../components/FileUpload';

const emptyForm = { title: '', category: '', content: '', status: 'draft', imageUrl: '', fileUrl: '', fileName: '', imageFile: null, file: null };
export default function Documents() {
    const { documents, pagination, query, isLoading, isSaving, error, fetchDocuments, setSearch, setCategoryFilter, setStatusFilter, setPage, setSort, clearFilters, addDocument, updateDocument, deleteDocument } = useDocuments();
    const [showFilters, setShowFilters] = useState(false);
    const [showModal, setShowModal] = useState(false);
    const [editingId, setEditingId] = useState(null);
    const [form, setForm] = useState(emptyForm);
    const [errors, setErrors] = useState({});
    const [viewDoc, setViewDoc] = useState(null);
    const [deleteConfirm, setDeleteConfirm] = useState(null);
    const imageInputRef = useRef(null);
    const fileInputRef = useRef(null);
    const totalPages = pagination?.totalPages || 1;
    const page = pagination?.page || query.page || 1;
    const total = pagination?.total || 0;
    const validate = () => {
        const validation = validateDocumentForm(form);
        setErrors(validation.errors);
        return validation.valid;
    };
    const openAdd = () => {
        setEditingId(null);
        setForm(emptyForm);
        setErrors({});
        setShowModal(true);
    };
    const openEdit = (doc) => {
        setEditingId(doc.id);
        setForm({ title: doc.title, category: doc.category, content: doc.content, status: doc.status, imageUrl: doc.imageUrl || '', fileUrl: doc.fileUrl || '', fileName: doc.fileName || '', imageFile: null, file: null });
        setErrors({});
        setShowModal(true);
    };
    const mapApiErrors = (apiErrors) => {
        if (!Array.isArray(apiErrors))
            return;
        setErrors(apiErrors.reduce((acc, item) => ({ ...acc, [item.field]: item.message }), {}));
    };
    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validate())
            return;
        const payload = new FormData();
        payload.append('title', form.title.trim());
        payload.append('category', form.category);
        payload.append('content', form.content.trim());
        payload.append('status', form.status);
        payload.append('imageUrl', form.imageFile ? '' : form.imageUrl || '');
        payload.append('fileUrl', form.file ? '' : form.fileUrl || '');
        payload.append('fileName', form.file ? '' : form.fileName || '');
        if (form.imageFile)
            payload.append('image', form.imageFile);
        if (form.file)
            payload.append('file', form.file);
        let response;
        if (editingId) {
            response = await updateDocument(editingId, payload);
        }
        else {
            response = await addDocument(payload);
        }
        if (response?.success)
            setShowModal(false);
        else
            mapApiErrors(response?.errors);
    };
    const handleImageUpload = (e) => {
        const file = e.target.files?.[0];
        if (!file)
            return;
        if (!file.type.startsWith('image/')) {
            setErrors((p) => ({ ...p, imageUrl: 'Please select an image file' }));
            return;
        }
        if (file.size > DOCUMENT_LIMITS.imageMaxBytes) {
            setErrors((p) => ({ ...p, imageUrl: 'Image must be under 5MB' }));
            return;
        }
        const previewUrl = URL.createObjectURL(file);
        setForm((p) => ({ ...p, imageUrl: previewUrl, imageFile: file }));
        setErrors((p) => ({ ...p, imageUrl: '' }));
    };
    const handleFileUpload = (e) => {
        const file = e.target.files?.[0];
        if (!file)
            return;
        if (file.size > DOCUMENT_LIMITS.fileMaxBytes) {
            setErrors((p) => ({ ...p, fileUrl: 'File must be under 10MB' }));
            return;
        }
        setForm((p) => ({ ...p, fileUrl: '', fileName: file.name, file }));
        setErrors((p) => ({ ...p, fileUrl: '' }));
    };
    const confirmDelete = async (id) => {
        const response = await deleteDocument(id);
        if (response?.success)
            setDeleteConfirm(null);
    };
    const resolveFileUrl = (url) => {
        if (!url)
            return '';
        if (url.startsWith('blob:') || url.startsWith('data:') || /^https?:\/\//i.test(url))
            return url;
        return `${API_ORIGIN}${url.startsWith('/') ? '' : '/'}${url}`;
    };
    const triggerBrowserDownload = (url, filename) => {
        const a = document.createElement('a');
        a.href = url;
        a.download = filename || 'download';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
    };
    const downloadFile = async (url, filename) => {
        const fileUrl = resolveFileUrl(url);
        if (!fileUrl)
            return;
        if (fileUrl.startsWith('blob:') || fileUrl.startsWith('data:')) {
            triggerBrowserDownload(fileUrl, filename);
            return;
        }
        try {
            const response = await fetch(fileUrl);
            if (!response.ok)
                throw new Error('Download failed');
            const blob = await response.blob();
            const objectUrl = URL.createObjectURL(blob);
            triggerBrowserDownload(objectUrl, filename);
            setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
        }
        catch (error) {
            console.error(error);
            window.open(fileUrl, '_blank', 'noopener,noreferrer');
        }
    };
    return (<div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Documents</h1>
          <p className="text-slate-400 mt-1">Manage your documents</p>
        </div>
        <button onClick={openAdd} className="inline-flex items-center gap-2 px-4 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-white text-sm font-medium rounded-lg transition-colors">
          <Plus className="w-4 h-4"/> Add Document
        </button>
      </div>

      {/* Search & Filter Bar */}
      <div className="bg-white/5 border border-white/10 rounded-xl p-4 space-y-3">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500"/>
            <input value={query.search} onChange={(e) => setSearch(e.target.value)} placeholder="Search documents..." className="w-full pl-10 pr-4 py-2.5 bg-white/5 border border-white/10 rounded-lg text-white placeholder-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500/50 transition"/>
          </div>
          <button onClick={() => setShowFilters(!showFilters)} className={`inline-flex items-center gap-2 px-4 py-2.5 border rounded-lg text-sm font-medium transition ${showFilters ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' : 'bg-white/5 border-white/10 text-slate-300 hover:border-white/20'}`}>
            <SlidersHorizontal className="w-4 h-4"/> Filters
          </button>
          <button onClick={fetchDocuments} disabled={isLoading} className="inline-flex items-center gap-2 px-4 py-2.5 bg-white/5 border border-white/10 rounded-lg text-sm font-medium text-slate-300 hover:border-white/20 transition disabled:opacity-60">
            <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`}/> Refresh
          </button>
        </div>

        {showFilters && (<div className="flex flex-col sm:flex-row gap-3 pt-3 border-t border-white/5">
            <select value={query.category} onChange={(e) => setCategoryFilter(e.target.value)} className="px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-sm text-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-500/50">
              <option value="">All Categories</option>
              {DOCUMENT_CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
            <select value={query.status} onChange={(e) => setStatusFilter(e.target.value)} className="px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-sm text-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-500/50">
              <option value="">All Statuses</option>
              {DOCUMENT_STATUSES.map((s) => <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>)}
            </select>
            {(query.search || query.category || query.status) && (<button onClick={clearFilters} className="px-3 py-2 text-sm text-red-400 hover:text-red-300 transition">
                Clear Filters
              </button>)}
          </div>)}
      </div>

      {error && (<div className="rounded-lg border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-300">
        {error}
      </div>)}

      {/* Table */}
      <div className="bg-white/5 border border-white/10 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/10">
                <th className="text-left p-4 text-slate-400 font-medium">
                  <button onClick={() => setSort('title')} className="inline-flex items-center gap-1 hover:text-white transition">
                    Title <ArrowUpDown className="w-3 h-3"/>
                  </button>
                </th>
                <th className="text-left p-4 text-slate-400 font-medium hidden md:table-cell">Category</th>
                <th className="text-left p-4 text-slate-400 font-medium">Status</th>
                <th className="text-left p-4 text-slate-400 font-medium hidden sm:table-cell">
                  <button onClick={() => setSort('updatedAt')} className="inline-flex items-center gap-1 hover:text-white transition">
                    Updated <ArrowUpDown className="w-3 h-3"/>
                  </button>
                </th>
                <th className="text-right p-4 text-slate-400 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {isLoading && (<tr>
                  <td colSpan={5} className="p-8 text-center text-slate-400">
                    <span className="inline-flex items-center gap-2"><Loader className="w-4 h-4 animate-spin"/> Loading documents...</span>
                  </td>
                </tr>)}
              {!isLoading && documents.map((doc) => (<tr key={doc.id} className="hover:bg-white/5 transition">
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="p-1.5 bg-emerald-500/10 rounded-lg">
                        <FileText className="w-4 h-4 text-emerald-400"/>
                      </div>
                      <div>
                        <p className="font-medium text-white">{doc.title}</p>
                        {doc.imageUrl && <span className="text-xs text-slate-500">Has image</span>}
                        {doc.fileName && <span className="text-xs text-blue-400 ml-1">/ {doc.fileName}</span>}
                      </div>
                    </div>
                  </td>
                  <td className="p-4 text-slate-400 hidden md:table-cell">{doc.category}</td>
                  <td className="p-4">
                    <span className={`inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-full font-medium ${DOCUMENT_STATUS_CONFIG[doc.status].bg} ${DOCUMENT_STATUS_CONFIG[doc.status].text}`}>
                      {DOCUMENT_STATUS_CONFIG[doc.status].label}
                    </span>
                  </td>
                  <td className="p-4 text-slate-400 hidden sm:table-cell">{new Date(doc.updatedAt).toLocaleDateString()}</td>
                  <td className="p-4">
                    <div className="flex items-center justify-end gap-1">
                      <button onClick={() => setViewDoc(doc)} className="p-2 text-slate-400 hover:text-blue-400 hover:bg-blue-500/10 rounded-lg transition" title="View">
                        <Eye className="w-4 h-4"/>
                      </button>
                      <button onClick={() => openEdit(doc)} className="p-2 text-slate-400 hover:text-emerald-400 hover:bg-emerald-500/10 rounded-lg transition" title="Edit">
                        <Edit3 className="w-4 h-4"/>
                      </button>
                      <button onClick={() => setDeleteConfirm(doc.id)} className="p-2 text-slate-400 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition" title="Delete">
                        <Trash2 className="w-4 h-4"/>
                      </button>
                    </div>
                  </td>
                </tr>))}
              {!isLoading && documents.length === 0 && (<tr>
                  <td colSpan={5} className="p-8 text-center text-slate-500">No documents found</td>
                </tr>)}
            </tbody>
          </table>
        </div>

        <Pagination
          page={page}
          totalPages={totalPages}
          total={total}
          limit={query.limit}
          onPageChange={setPage}
        />
      </div>

      {/* Add/Edit Modal */}
      <Modal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title={editingId ? 'Edit Document' : 'Add Document'}
      >
        <form onSubmit={handleSubmit} className="p-5 space-y-5">
          <Input
            label="Title"
            value={form.title}
            onChange={(e) => {
              setForm((p) => ({ ...p, title: e.target.value }));
              setErrors((p) => ({ ...p, title: '' }));
            }}
            error={errors.title}
            placeholder="Document title"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Select
              label="Category"
              value={form.category}
              onChange={(e) => {
                setForm((p) => ({ ...p, category: e.target.value }));
                setErrors((p) => ({ ...p, category: '' }));
              }}
              error={errors.category}
              placeholder="Select category"
              options={DOCUMENT_CATEGORIES}
            />

            <Select
              label="Status"
              value={form.status}
              onChange={(e) => {
                setForm((p) => ({ ...p, status: e.target.value }));
                setErrors((p) => ({ ...p, status: '' }));
              }}
              error={errors.status}
              options={[
                { value: 'draft', label: 'Draft' },
                { value: 'published', label: 'Published' },
                { value: 'archived', label: 'Archived' },
              ]}
            />
          </div>

          <Textarea
            label="Content"
            value={form.content}
            onChange={(e) => {
              setForm((p) => ({ ...p, content: e.target.value }));
              setErrors((p) => ({ ...p, content: '' }));
            }}
            error={errors.content}
            placeholder="Document content..."
          />

          <FileUpload
            label="Image"
            type="image"
            value={form.imageUrl}
            onChange={handleImageUpload}
            onClear={() => setForm((p) => ({ ...p, imageUrl: '', imageFile: null }))}
            accept="image/*"
            maxSizeLabel="PNG, JPG up to 5MB"
            error={errors.imageUrl}
          />

          <FileUpload
            label="Attachment"
            type="file"
            value={form.fileName}
            onChange={handleFileUpload}
            onClear={() => setForm((p) => ({ ...p, fileUrl: '', fileName: '', file: null }))}
            maxSizeLabel="Any file up to 10MB"
            error={errors.fileUrl}
          />

          <div className="flex items-center gap-3 pt-2">
            <button
              type="submit"
              disabled={isSaving}
              className="inline-flex items-center gap-2 px-6 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-white text-sm font-medium rounded-lg transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {isSaving && <Loader className="w-4 h-4 animate-spin" />}
              {editingId ? 'Update Document' : 'Create Document'}
            </button>
            <button
              type="button"
              onClick={() => setShowModal(false)}
              disabled={isSaving}
              className="px-6 py-2.5 bg-white/5 hover:bg-white/10 text-slate-300 text-sm font-medium rounded-lg transition-colors border border-white/10 disabled:opacity-60"
            >
              Cancel
            </button>
          </div>
        </form>
      </Modal>

      {/* View Modal */}
      <Modal
        isOpen={!!viewDoc}
        onClose={() => setViewDoc(null)}
        title={viewDoc?.title || ''}
      >
        {viewDoc && (
          <div className="p-5 space-y-4">
            <div className="flex flex-wrap gap-3">
              <span className={`inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-full font-medium ${DOCUMENT_STATUS_CONFIG[viewDoc.status].bg} ${DOCUMENT_STATUS_CONFIG[viewDoc.status].text}`}>
                {DOCUMENT_STATUS_CONFIG[viewDoc.status].label}
              </span>
              <span className="text-xs px-2.5 py-1 rounded-full bg-white/10 text-slate-400">{viewDoc.category}</span>
            </div>
            {viewDoc.imageUrl && (
              <div className="relative group">
                <img src={viewDoc.imageUrl} alt={viewDoc.title} className="w-full h-48 object-cover rounded-lg border border-white/10" />
                <button
                  type="button"
                  onClick={() => downloadFile(viewDoc.imageUrl, `${viewDoc.title}-image.png`)}
                  className="absolute bottom-2 right-2 p-2 bg-black/60 text-white rounded-lg opacity-0 group-hover:opacity-100 transition hover:bg-emerald-500/80"
                  title="Download image"
                >
                  <Download className="w-4 h-4" />
                </button>
              </div>
            )}
            <p className="text-slate-300 text-sm leading-relaxed whitespace-pre-wrap">{viewDoc.content}</p>
            {viewDoc.fileName && (
              <div className="flex items-center gap-3 p-3 bg-white/5 border border-white/10 rounded-lg">
                <File className="w-5 h-5 text-blue-400 shrink-0" />
                <span className="text-sm text-slate-300 flex-1 truncate">{viewDoc.fileName}</span>
                <button
                  type="button"
                  onClick={() => downloadFile(viewDoc.fileUrl, viewDoc.fileName)}
                  className="p-2 text-blue-400 hover:text-emerald-400 hover:bg-emerald-500/10 rounded-lg transition"
                  title="Download file"
                >
                  <Download className="w-4 h-4" />
                </button>
              </div>
            )}
            <div className="flex gap-4 text-xs text-slate-500 pt-2 border-t border-white/5">
              <span>Created: {new Date(viewDoc.createdAt).toLocaleDateString()}</span>
              <span>Updated: {new Date(viewDoc.updatedAt).toLocaleDateString()}</span>
            </div>
          </div>
        )}
      </Modal>

      {/* Delete Confirmation */}
      <ConfirmModal
        isOpen={!!deleteConfirm}
        onClose={() => setDeleteConfirm(null)}
        onConfirm={() => confirmDelete(deleteConfirm)}
        isConfirming={isSaving}
        title="Delete Document"
        message="Are you sure you want to delete this document? This action cannot be undone."
        confirmText="Delete"
        cancelText="Cancel"
        type="danger"
      />
    </div>);
}
