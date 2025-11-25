import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { deleteImage, updateImage } from "../redux/imageSlice.js";

export default function Gallery() {
    const images = useSelector((state) => state.images.list);
    const dispatch = useDispatch();

    const [selectedImage, setSelectedImage] = useState(null);

    const [editData, setEditData] = useState({
        imageName: "",
        width: "",
        height: "",
        description: "",
        clickedBy: "",
        price: "",
    });

    const openEditModal = (img) => {
        setSelectedImage(img);
        setEditData({
            imageName: img.imageName,
            width: img.width,
            height: img.height,
            description: img.description,
            clickedBy: img.clickedBy,
            price: img.price,
        });
    };

    const handleChange = (e) => {
        setEditData({ ...editData, [e.target.name]: e.target.value });
    };

    return (
        <div className="container mt-5">
            <h2 className="text-center mb-4">Image Gallery</h2>

            <div className="row g-4">
                {images.map((img) => (
                    <div className="col-md-3" key={img.id}>
                        <div className="card shadow-sm">
                            <img
                                src={img.imageURL}
                                className="card-img-top"
                                alt={img.imageName}
                                style={{ height: "200px", objectFit: "cover", cursor: "pointer" }}
                                data-bs-toggle="modal"
                                data-bs-target="#detailModal"
                                onClick={() => setSelectedImage(img)}
                            />
                        </div>
                    </div>
                ))}
            </div>

           
            <div className="modal fade" id="detailModal" tabIndex="-1">
                <div className="modal-dialog modal-lg">
                    <div className="modal-content">

                        {selectedImage && (
                            <div className="row g-0">
                                <div className="col-md-6">
                                    <img
                                        src={selectedImage.imageURL}
                                        className="img-fluid h-100"
                                        alt={selectedImage.imageName}
                                    />
                                </div>

                                <div className="col-md-6 p-3">
                                    <h4>{selectedImage.imageName}</h4>

                                    <p><strong>Size:</strong> {selectedImage.width} × {selectedImage.height}</p>
                                    <p><strong>Description:</strong> {selectedImage.description}</p>
                                    <p><strong>Clicked By:</strong> {selectedImage.clickedBy}</p>
                                    <p><strong>Price:</strong> ₹{selectedImage.price}</p>

                                    <button
                                        className="btn btn-primary mt-3 me-2"
                                        data-bs-toggle="modal"
                                        data-bs-target="#editModal"
                                        onClick={() => openEditModal(selectedImage)}
                                    >
                                        Update
                                    </button>

                                    <button
                                        className="btn btn-danger mt-3"
                                        onClick={() => dispatch(deleteImage(selectedImage.id))}
                                        data-bs-dismiss="modal"
                                    >
                                        Delete
                                    </button>

                                </div>
                            </div>
                        )}

                    </div>
                </div>
            </div>

           
            <div className="modal fade" id="editModal" tabIndex="-1">
                <div className="modal-dialog">
                    <div className="modal-content p-3">

                        <h4>Edit Image</h4>

                        <input name="imageName" value={editData.imageName} className="form-control mb-2" onChange={handleChange} />
                        <input name="width" value={editData.width} className="form-control mb-2" onChange={handleChange} />
                        <input name="height" value={editData.height} className="form-control mb-2" onChange={handleChange} />
                        <textarea name="description" value={editData.description} className="form-control mb-2" onChange={handleChange}></textarea>
                        <input name="clickedBy" value={editData.clickedBy} className="form-control mb-2" onChange={handleChange} />
                        <input name="price" value={editData.price} className="form-control mb-2" onChange={handleChange} />

                        <button
                            className="btn btn-success mt-2"
                            data-bs-dismiss="modal"
                            onClick={() =>
                                dispatch(updateImage({ id: selectedImage.id, updatedData: editData }))
                            }
                        >
                            Save Changes
                        </button>
                    </div>
                </div>
            </div>

        </div>
    );
}
