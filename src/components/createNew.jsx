import { useState } from "react";
import { useCreateNewProductMutation } from "../service/ecommerce";
export default function CreateNewProduct() {

    const [isAdd, setIsAdd] = useState(false);
    const [saving, setSaving] = useState(false)


    const handleChange = (e) => {
        setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
    }

    const payload = {
        "name": "from lyhour RTK",
        "description": "Description of new product",
        "computerSpec": {
            "processor": "string",
            "ram": "string",
            "storage": "string",
            "gpu": "string",
            "os": "string",
            "screenSize": "string",
            "battery": "string"
        },
        "stockQuantity": 0,
        "priceIn": 1000,
        "priceOut": 1001,
        "discount": 1,
        "color": [
            {
                "color": "string",
                "images": [
                    "string"
                ]
            }
        ],
        "thumbnail": "string",
        "warranty": "string",
        "availability": true,
        "images": [
            "string"
        ],
        "categoryUuid": "462d9f60-8346-45ab-b8b3-a597d240965b",
        "supplierUuid": "a34496d2-370e-4332-8c6d-b4a6bc069bf1",
        "brandUuid": "8f2e3bcb-bb0b-45a1-b9bc-1d43f08f0ddb",
    }

    const [form, setForm] = useState({
        name: '',
        description: '',
        priceOut: '',
        discount: '',
        thumbnail: '',
    })

    const [createNewProduct] = useCreateNewProductMutation();
    const handleCloseAdd = () => {
        setIsAdd(false);
    }

    const handleAddNew = async (e) => {
        e.preventDefault()
        setSaving(true)

        // Explicitly construct the payload to avoid strict JSON parse errors.
        // We only send fields we are editing + fields the API explicitly requires.
        const newProduct = {
            name: form.name,
            description: form.description,
            priceOut: Number(form.priceOut),
            discount: Number(form.discount),
            thumbnail: form.thumbnail,
            "computerSpec": {
                "processor": "string",
                "ram": "string",
                "storage": "string",
                "gpu": "string",
                "os": "string",
                "screenSize": "string",
                "battery": "string"
            },

            // Required fields from the API error
            priceIn: form.priceIn || 1000,
            stockQuantity: form.stockQuantity || 0,
            categoryUuid: form.categoryUuid || form.category?.uuid || "462d9f60-8346-45ab-b8b3-a597d240965b",
            supplierUuid: form.supplierUuid || form.supplier?.uuid || "a34496d2-370e-4332-8c6d-b4a6bc069bf1",
            brandUuid: form.brandUuid || form.brand?.uuid || "8f2e3bcb-bb0b-45a1-b9bc-1d43f08f0ddb"
        };

        await createNewProduct({ newProduct })
        setSaving(false)
        setIsAdd(false)
    }

    return (
        <div className="bg-white">
            <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6 sm:py-24 lg:max-w-7xl lg:px-8">
                <h2 className="text-2xl font-bold tracking-tight text-gray-900">Create New Product</h2>

                <div className="mt-6 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4 xl:gap-x-8">
                    <button onClick={() => setIsAdd(true)} className="btn btn-primary">Add Product</button>
                </div>
            </div>

            {/* ── Edit Modal ── */}
            {isAdd && (
                <div className="modal-overlay" onClick={() => setIsAdd(false)}>
                    <div className="modal" onClick={e => e.stopPropagation()}>
                        <div className="modal__header">
                            <h2 className="modal__title">Edit Product</h2>
                            <button className="modal__close" onClick={() => setIsAdd(false)} aria-label="Close">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
                            </button>
                        </div>

                        <form className="modal__form" onSubmit={handleAddNew}>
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
                                <button type="button" className="btn btn--cancel" onClick={() => setIsAdd(false)}>Cancel</button>
                                <button type="submit" className="btn btn--save" disabled={saving}>
                                    {saving ? <><span className="spinner spinner--light" /> Saving…</> : 'Save Changes'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

        </div>
    )
}