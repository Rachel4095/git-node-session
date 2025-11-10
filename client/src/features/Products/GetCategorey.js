
import { useGetCategoreyQuery } from "./productsApiSlice";
import { useAddToBasketMutation } from "../basket/basketApiSlice"
import { DataView, DataViewLayoutOptions } from 'primereact/dataview';
import { Button } from 'primereact/button';
import { useNavigate, useParams } from "react-router-dom";




export default function GetCategorey() {


    const { category } = useParams()

    const { data: products = [], isLoading, isError, error } = useGetCategoreyQuery(category);
    const [addItem, { error: basketError, isError: isBasketError, isSuccess: isBasketSuccess, isLoading: isBasketLoading }] = useAddToBasketMutation()
    const navigate = useNavigate()
    const addToBasket = async (product) => {
        await addItem({ id: product, quantity: 1 })
        //alert("המוצר נוסף בהצלחה!")
    }


    if (isBasketLoading) return <h2>loading...</h2>;

    // if (isBasketError) return <h2>{basketError?.data|| "שגיאה בהוספה לסל"}</h2>;


    if (isLoading) return <h2>loading...</h2>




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

    const gridItem = (product) => {
        return (<>
            {/* {isError && (
            <div className="error-message">
                {error?.data|| "שגיאה בהוספה לסל"}
            </div>
        )} */}
            {/* {isBasketError && (
            <div className="error-message">
                {basketError?.data|| "שגיאה בהוספה לסל"}
            </div>
        )} */}
            <div
                key={product._id}
                style={{ width: '20%', padding: '0.5rem', boxSizing: 'border-box' }}
            >
                <div className="surface-border surface-card border-round">
                    <div className="flex flex-column align-items-center gap-3 py-5">
                        <img
                            className="w-12 shadow-2 border-round"
                            src={product.imageUrl}
                            alt={product.name}
                            onClick={() => navigate(`/getTheProduct/${product._id}`)}
                        />
                        <div className="text-xl font-bold">{product.name}</div>
                        <span className="text-xl font-semibold">₪{product.price}</span>
                    </div>
                    <div className="flex align-items-center justify-content-between">
                        <Button
                            label="קניה מהירה"
                            className="p-button-sm"
                            style={{
                                backgroundColor: 'black',
                                color: 'white',
                                border: 'none',
                                width: "100%"
                            }}
                            disabled={product.inventoryStatus === 'OUTOFSTOCK'}
                            onClick={() => { addToBasket(product._id) }}
                        />
                    </div>
                </div>
            </div>
        </>);
    };

    const gridTemplate = (products) => {
        return (<>
            <div>
                {isBasketError && (
                    <div className="error-message">
                        עליך להתחבר תחילה
                    </div>
                )}</div>
            <div className="grid grid-nogutter flex flex-wrap">
                {products.map((product) => gridItem(product))}
            </div>
        </>);
    };

    return (
        <div className="card">
            <DataView value={products} layout="grid" listTemplate={gridTemplate} />
        </div>
    );
}