
import { useState } from "react"
import {useUpdateProducteMutation} from "./productsApiSlice"


const UpDateProduct=()=>{

    const product=localStorage.getItem("product")
    console.log(product);
    
    const[values,setValues]=useState({
        name:"",
        descreption:"",
        category:"",
        price:0,
        imageUrl:"",
        rating:0,
        inventoryStatus:""
    })

    return (
        <div className="flex justify-content-center mt-5">
            <Card title="עדכון מוצר" className="w-full md:w-8 lg:w-6">
                <div className="p-fluid formgrid grid gap-4">
                    <div className="field col-12">
                        <label htmlFor="name">שם מוצר</label>
                        <InputText id="name" value={productData.name} onChange={(e) => setProductData({ ...productData, name: e.target.value })} />
                    </div>

                    <div className="field col-12">
                        <label htmlFor="price">מחיר</label>
                        <InputNumber id="price" value={productData.price} onValueChange={(e) => setProductData({ ...productData, price: e.value })} mode="currency" currency="ILS" locale="he-IL" />
                    </div>

                    <div className="field col-12">
                        <label htmlFor="category">קטגוריה</label>
                        <Dropdown id="category" value={productData.category} options={categories} onChange={(e) => setProductData({ ...productData, category: e.value })} placeholder="בחר קטגוריה" />
                    </div>

                    <div className="field col-12">
                        <label htmlFor="image">תמונה</label>
                        <FileUpload mode="basic" name="demo[]" url="/upload" chooseLabel="בחר תמונה" auto customUpload={true} onSelect={(e) => {
                            const file = e.files[0];
                            const url = URL.createObjectURL(file);
                            setProductData({ ...productData, imageUrl: url });
                        }} />
                        {productData.imageUrl && (
                            <img src={productData.imageUrl} alt="תמונה" className="mt-3 border-round shadow-2" style={{ width: '100px' }} />
                        )}
                    </div>

                    <div className="field col-12">
                        <Button label="שמור שינויים" icon="pi pi-save" className="w-full p-button-success" onClick={handleUpdate} />
                    </div>
                </div>
            </Card>
        </div>
    );
}

import { useState, useEffect } from 'react';
import { InputText } from 'primereact/inputtext';
import { InputNumber } from 'primereact/inputnumber';
import { Dropdown } from 'primereact/dropdown';
import { FileUpload } from 'primereact/fileupload';
import { Button } from 'primereact/button';
import { Card } from 'primereact/card';
import { useParams, useNavigate } from 'react-router-dom';

export default function UpdateProductPage() {
    const { id } = useParams(); // מזהה המוצר מהרואטר
    const navigate = useNavigate();

    // כאן את אמורה לשלוף את המוצר הקיים לפי ID
    // בינתיים נשים סטייטים לצורך הדגמה
    const [productData, setProductData] = useState({
        name: '',
        price: 0,
        category: null,
        imageUrl: '',
    });

    const categories = [
        { label: 'ביגוד', value: 'ביגוד' },
        { label: 'אלקטרוניקה', value: 'אלקטרוניקה' },
        { label: 'ספרים', value: 'ספרים' },
    ];

    const handleUpdate = () => {
        // כאן תבצעי קריאה ל-RTK Mutation לעדכון המוצר
        console.log("Updating:", productData);
        navigate('/product'); // חזרה לעמוד ניהול
    };

    return (
        <div className="flex justify-content-center mt-5">
            <Card title="עדכון מוצר" className="w-full md:w-8 lg:w-6">
                <div className="p-fluid formgrid grid gap-4">
                    <div className="field col-12">
                        <label htmlFor="name">שם מוצר</label>
                        <InputText id="name" value={productData.name} onChange={(e) => setProductData({ ...productData, name: e.target.value })} />
                    </div>

                    <div className="field col-12">
                        <label htmlFor="price">מחיר</label>
                        <InputNumber id="price" value={productData.price} onValueChange={(e) => setProductData({ ...productData, price: e.value })} mode="currency" currency="ILS" locale="he-IL" />
                    </div>

                    <div className="field col-12">
                        <label htmlFor="category">קטגוריה</label>
                        <Dropdown id="category" value={productData.category} options={categories} onChange={(e) => setProductData({ ...productData, category: e.value })} placeholder="בחר קטגוריה" />
                    </div>

                    <div className="field col-12">
                        <label htmlFor="image">תמונה</label>
                        <FileUpload mode="basic" name="demo[]" url="/upload" chooseLabel="בחר תמונה" auto customUpload={true} onSelect={(e) => {
                            const file = e.files[0];
                            const url = URL.createObjectURL(file);
                            setProductData({ ...productData, imageUrl: url });
                        }} />
                        {productData.imageUrl && (
                            <img src={productData.imageUrl} alt="תמונה" className="mt-3 border-round shadow-2" style={{ width: '100px' }} />
                        )}
                    </div>

                    <div className="field col-12">
                        <Button label="שמור שינויים" icon="pi pi-save" className="w-full p-button-success" onClick={handleUpdate} />
                    </div>
                </div>
            </Card>
        </div>
    );
}
