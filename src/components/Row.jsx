import React, { useState } from 'react'
import { useUpdateProductByUUIDMutation } from '../service/ecommerce'

export default function Row({ value, deleteProductByUUID }) {
    const [deleting, setDeleting] = useState(false)
    const [editing, setEditing] = useState(false)
    const [saving, setSaving] = useState(false)
    const [form, setForm] = useState({
        name: value.name || '',
        description: value.description || '',
        priceOut: value.priceOut || '',
        discount: value.discount || '',
        thumbnail: value.thumbnail || '',
    })

    const [updateProduct] = useUpdateProductByUUIDMutation()

    const handleDelete = async () => {
        setDeleting(true)
        await deleteProductByUUID({ uuid: value.uuid })
        setDeleting(false)
    }

    const handleEditOpen = () => {
        setForm({
            name: value.name || '',
            description: value.description || '',
            priceOut: value.priceOut || '',
            discount: value.discount || '',
            thumbnail: value.thumbnail || '',
        })
        setEditing(true)
    }

    const handleChange = (e) => {
        setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
    }

    const handleSave = async (e) => {
        e.preventDefault()
        setSaving(true)
        
        // Explicitly construct the payload to avoid strict JSON parse errors.
        // We only send fields we are editing + fields the API explicitly requires.
        const updatedProduct = {
            name: form.name,
            description: form.description,
            priceOut: Number(form.priceOut),
            discount: Number(form.discount),
            thumbnail: form.thumbnail,

            // Required fields from the API error
            priceIn: value.priceIn || 1000,
            stockQuantity: value.stockQuantity || 0,
            categoryUuid: value.categoryUuid || value.category?.uuid || "462d9f60-8346-45ab-b8b3-a597d240965b",
            supplierUuid: value.supplierUuid || value.supplier?.uuid || "a34496d2-370e-4332-8c6d-b4a6bc069bf1",
            brandUuid: value.brandUuid || value.brand?.uuid || "8f2e3bcb-bb0b-45a1-b9bc-1d43f08f0ddb"
        };

        await updateProduct({ uuid: value.uuid, updatedProduct })
        setSaving(false)
        setEditing(false)
    }

    const fallbackImg = `https://placehold.co/400x300/1e293b/94a3b8?text=${encodeURIComponent(value.name?.slice(0, 10) || 'Product')}`

    return (
        <>
            <article className="product-card">
                <div className="product-card__image-wrap">
                    <img
                        src={value.thumbnail || fallbackImg}
                        alt={value.name}
                        className="product-card__image"
                        onError={e => { e.target.src = fallbackImg }}
                    />
                    <div className="product-card__badge">
                        {value.availability ? 'In Stock' : 'Out of Stock'}
                    </div>
                </div>

                <div className="product-card__body">
                    <h3 className="product-card__name">{value.name}</h3>
                    <p className="product-card__desc">{value.description || 'No description available.'}</p>

                    <div className="product-card__price-row">
                        <span className="product-card__price">
                            ${Number(value.priceOut || 0).toLocaleString()}
                        </span>
                        {value.discount > 0 && (
                            <span className="product-card__discount">-{value.discount}%</span>
                        )}
                    </div>

                    <div className="product-card__actions">
                        <button className="btn btn--edit" onClick={handleEditOpen}>
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" /><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" /></svg>
                            Edit
                        </button>
                        <button className="btn btn--delete" onClick={handleDelete} disabled={deleting}>
                            {deleting
                                ? <span className="spinner" />
                                : <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="3 6 5 6 21 6" /><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" /><path d="M10 11v6" /><path d="M14 11v6" /><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" /></svg>
                            }
                            {deleting ? 'Deleting…' : 'Delete'}
                        </button>
                    </div>
                </div>
            </article>

            {/* ── Edit Modal ── */}
            {editing && (
                <div className="modal-overlay" onClick={() => setEditing(false)}>
                    <div className="modal" onClick={e => e.stopPropagation()}>
                        <div className="modal__header">
                            <h2 className="modal__title">Edit Product</h2>
                            <button className="modal__close" onClick={() => setEditing(false)} aria-label="Close">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
                            </button>
                        </div>

                        <form className="modal__form" onSubmit={handleSave}>
                            <div className="form-group">
                                <label className="form-label">Name</label>
                                <input className="form-input" name="name" value={form.name} onChange={handleChange} required />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Description</label>
                                <textarea className="form-input form-textarea" name="description" value={form.description} onChange={handleChange} rows={3} />
                            </div>
                            <div className="form-row">
                                <div className="form-group">
                                    <label className="form-label">Price ($)</label>
                                    <input className="form-input" name="priceOut" type="number" value={form.priceOut} onChange={handleChange} />
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Discount (%)</label>
                                    <input className="form-input" name="discount" type="number" value={form.discount} onChange={handleChange} />
                                </div>
                            </div>
                            <div className="form-group">
                                <label className="form-label">Thumbnail URL</label>
                                <input className="form-input" name="thumbnail" value={form.thumbnail} onChange={handleChange} />
                                {form.thumbnail && (
                                    <img src={form.thumbnail} alt="preview" className="form-img-preview" onError={e => e.target.style.display = 'none'} />
                                )}
                            </div>

                            <div className="modal__actions">
                                <button type="button" className="btn btn--cancel" onClick={() => setEditing(false)}>Cancel</button>
                                <button type="submit" className="btn btn--save" disabled={saving}>
                                    {saving ? <><span className="spinner spinner--light" /> Saving…</> : 'Save Changes'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </>
    )
}
