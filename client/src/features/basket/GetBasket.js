
import React, { useState, useEffect } from 'react';
import { Button } from 'primereact/button';
import { DataView } from 'primereact/dataview';
import { Rating } from 'primereact/rating';
import { Tag } from 'primereact/tag';
import { classNames } from 'primereact/utils';
import { useGetTheBasketQuery, useIncreaseItemMutation, useReduceItemMutation,useDeleteItemMutation } from "./basketApiSlice"
import { jwtDecode } from 'jwt-decode';


export default function GetBasket() {
    const [products, setProducts] = useState([]);
    const token = localStorage.getItem("token")
    const decod = token ? jwtDecode(token) : null;
    const id=decod?._id
 
    const { data, isError, error, isSuccess, isLoading, refetch } = useGetTheBasketQuery(id,{skip:!id})
    const [plus, { isError: isErrorP, error: errorP, isSuccess: isSuccessP, isLoading: isLoadingP }] = useIncreaseItemMutation()
    const [minuse, { isError: isErrorM, error: errorM, isSuccess: isSuccessM, isLoading: isLoadingM }] = useReduceItemMutation()
    const [delet, { isError: isErrorD, error: errorD, isSuccess: isSuccessD, isLoading: isLoadingD }] = useDeleteItemMutation()
    

    useEffect(() => {
        if (data && data.items) {
            setProducts(data.items);
            refetch()
        }
    }, [data]);

    const decrease = async (_id) => {
        await minuse({ _id })
        refetch()
    }

    const increase = async (_id) => {
        await plus({ _id })
        refetch()
    }


    const deleteItem=async(id)=>{
    await delet({id})
    refetch()
    }
   




    

    if (isLoading || isLoadingP || isLoadingM || isLoadingD)
        return <p>טוען...</p>;
    
    if (isError)
        return <p>שגיאה: {error?.data || "שגיאה כללית בהבאת הסל"}</p>;
    
    if (isErrorP)
        return <p>שגיאה: {errorP?.data || "שגיאה בהוספת כמות"}</p>;
    
    if (isErrorM)
        return <p>שגיאה: {errorM?.data || "שגיאה בהפחתת כמות"}</p>;
    
    if (isErrorD)
        return <p>שגיאה: {errorD?.data || "שגיאה במחיקת מוצר"}</p>;
    
    if(!token)
        return <p>עליך להתחבר תחילה</p>
    
        

    if ( !data||!data.items || data.items.length === 0)
        return <p>לא נמצא מוצר בסל</p>;
    



    const getSeverity = (product) => {
        switch (product.inventoryStatus) {
            case 'INSTOCK':
                return 'success';

            case 'LOWSTOCK':
                return 'warning';

            case 'OUTOFSTOCK':
                return 'danger';

            default:
                return null;
        }
    };

    const itemTemplate = (product, index) => {
        const p = product.products
        if (!p) {
            return (
                <div className="col-12" key={index}>
                    <div className="p-4">
                        <p>⚠️ מוצר זה הוסר מהמלאי ואינו זמין יותר.</p>
                    </div>
                </div>
            );
        }
        return (<>
            <div className="col-12" key={p._id}>
                <div className={classNames('flex flex-column xl:flex-row xl:align-items-start p-4 gap-4', { 'border-top-1 surface-border': index !== 0 })}>
                    <img className="w-9 sm:w-16rem xl:w-10rem shadow-2 block xl:block mx-auto border-round" src={p.imageUrl} alt={p.name} />
                    <div className="flex flex-column sm:flex-row justify-content-between align-items-center xl:align-items-start flex-1 gap-4">
                        <div className="flex flex-column align-items-center sm:align-items-start gap-3">
                            <div className="text-2xl font-bold text-900">{p.name}</div>
                            <Rating value={p.rating} readOnly cancel={false}></Rating>
                            <div className="flex align-items-center gap-3">
                                <span className="flex align-items-center gap-2">
                                    <i className="pi pi-tag"></i>
                                    <span className="font-semibold">{p.category}</span>
                                </span>
                                {/* <Tag value={p.inventoryStatus} severity={getSeverity(p)}></Tag> */}

                                <span className="text-2xl font-semibold">₪{p.price}</span>
                            </div>
                        </div>
                        <div className="flex sm:flex-column align-items-center sm:align-items-end gap-3 sm:gap-2">
                            <span className="text-2xl font-semibold">₪{p.price * product.quantity}</span>

                            <div style={{
                                display: 'inline-flex', alignItems: 'center', border: '1px solid #ccc', borderRadius: '4px', padding: '2px 6px',
                                background: 'transparent', userSelect: 'none', gap: '6px', minWidth: '80px', justifyContent: 'center', fontSize: '1rem', color: 'black'
                            }}>

                                <Button icon="pi pi-plus" onClick={() => { increase(p._id) }} className="p-button-text p-button-sm" aria-label="Increase quantity" style={{ color: 'black' }} />
                                <span style={{ minWidth: '20px', textAlign: 'center' }}>{product.quantity}</span>
                                <Button icon="pi pi-minus" onClick={() => { decrease(p._id) }} className="p-button-text p-button-sm" aria-label="Decrease quantity" style={{ color: 'black' }} />
                            </div>

                            <Button icon="pi pi-trash"className="p-button-text p-button-sm"style={{color: 'black',backgroundColor: 'white',border: '1px solid #ccc',borderRadius: '4px'}}
                                aria-label="Remove item" onClick={()=>{deleteItem(p._id)}}/>
                        </div>
                    </div>
                </div>
            </div>
        </>);
    };

    const listTemplate = (items) => {
        if (!items || items.length === 0) return null;

        let list = items.map((product, index) => {
            return itemTemplate(product, index);
        });

        return <div className="grid grid-nogutter">{list}</div>;
    };

    return (
        <div className="card">
            <h2>סל קניות</h2>
            <DataView value={products} listTemplate={listTemplate} />

        </div>
    )
}



