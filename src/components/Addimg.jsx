import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addImage } from "../redux/imageSlice.js";


export default function ImageForm() {
    const dispatch = useDispatch();

    const [formData, setFormData] = useState({
        image: null,
        imageName: "",
        width: "",
        height: "",
        description: "",
        clickedBy: "",
        price: "",
    });

    const handleChange = (e) => {
        const { name, value, files } = e.target;
        setFormData({ ...formData, [name]: files ? files[0] : value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const imageURL = URL.createObjectURL(formData.image);

        const newImage = {
            id: Date.now(),
            imageURL,
            ...formData,
        };

        dispatch(addImage(newImage));

        setFormData({
            image: null,
            imageName: "",
            width: "",
            height: "",
            description: "",
            clickedBy: "",
            price: "",

        })

        alert("Image Added!");
    };

    return (
        <div
            className="d-flex justify-content-center align-items-center"
            style={{ minHeight: "100vh" }}
        >
            <div className="card shadow p-4" style={{ width: "28rem" }}>
                <h3 className="text-center mb-4">Image Upload Form</h3>

                <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                        <label className="form-label">Upload Image</label>
                        <input type="file" className="form-control" name="image" onChange={handleChange} />
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Image Name</label>
                        <input type="text" className="form-control" name="imageName"
                            onChange={handleChange} placeholder="Enter image name" />
                    </div>

                    <div className="row mb-3">
                        <label className="form-label">Image Size (W × H)</label>
                        <div className="col">
                            <input type="number" className="form-control" name="width"
                                placeholder="Width" onChange={handleChange} />
                        </div>
                        <div className="col">
                            <input type="number" className="form-control" name="height"
                                placeholder="Height" onChange={handleChange} />
                        </div>
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Image Description</label>
                        <textarea className="form-control" rows="3" name="description"
                            placeholder="Enter description" onChange={handleChange}></textarea>
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Image Clicked By</label>
                        <input type="text" className="form-control" name="clickedBy"
                            placeholder="Enter photographer name" onChange={handleChange} />
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Image Price (₹)</label>
                        <input type="number" className="form-control" name="price"
                            placeholder="Enter price" onChange={handleChange} />
                    </div>

                    <button className="btn btn-primary w-100" type="submit">Submit</button>
                </form>
            </div>
        </div>
    );
}
