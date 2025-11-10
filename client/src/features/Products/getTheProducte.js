
import React, { useState } from 'react';
import { useGetTheProducteQuery } from "./productsApiSlice";
import { useParams } from 'react-router-dom';
import { useAddToBasketMutation } from '../basket/basketApiSlice';
import { InputNumber } from 'primereact/inputnumber';
import { Button } from 'primereact/button';
import { Rating } from 'primereact/rating'; 
import './GetTheProduct.css'; 

const GetTheProducte = () => {
    const { id } = useParams();
    const { data, error, isError, isLoading } = useGetTheProducteQuery(id);
    const [addItem, { isLoading: isLoadingBasket, isError: isErrorBasket, error: errorBasket }] = useAddToBasketMutation();
    const [quantity, setQuantity] = useState(1);

    if (isLoading || isLoadingBasket) return <p>טוען...</p>;
    if (isError || isErrorBasket) return <p>שגיאה: {JSON.stringify(error || errorBasket)}</p>;
    if (!data) return <p>לא נמצא מוצר</p>;

    const addToBasket = async() => {
       await addItem({ id: data._id, quantity });
        //alert("המוצר נוסף לסל");
    };

    return (
        <div className="product-container">
            <div className="product-image">
                <img src={data.imageUrl} alt={data.name} />
            </div>
            <div className="product-details">
                <h2 className="product-title">{data.name}</h2>
                 <Rating className='rating' value={data.rating} readOnly cancel={false}></Rating>
                <p className="product-price">₪{data.price}</p>


                <div className="product-quantity">
                    <label htmlFor="quantity">כמות:</label>
                    <InputNumber
                        inputId="quantity"
                        value={quantity}
                        onValueChange={(e) => setQuantity(e.value)}
                        min={1}
                        showButtons
                        buttonLayout="horizontal"
                        incrementButtonIcon="pi pi-plus"
                        decrementButtonIcon="pi pi-minus"
                        decrementButtonClassName="p-button-secondary custom-qty-btn"
                        incrementButtonClassName="p-button-secondary custom-qty-btn"
                        inputStyle={{ textAlign: 'center', width: '60px', fontSize: '1.2rem' }}
                    />
                </div>
<p className="product-description">{data.description}</p>
                <Button
                    label="הוספה לסל"
                    icon="pi pi-shopping-cart"
                    className="add-to-cart-button"
                    disabled={data.inventoryStatus==='OUTOFSTOCK'}
                    onClick={addToBasket}
                />
                
            </div>

        </div>
    );
};

export default GetTheProducte;




