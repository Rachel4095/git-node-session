
import "../App.css"
import React, { useState, useEffect } from 'react';
import { Button } from 'primereact/button';
import { Link, useNavigate } from 'react-router-dom';

export default function Navbar() {
    const navigate = useNavigate()
    const [promoIndex, setPromoIndex] = useState(0);
    const promotions = [
        'משלוח חינם בקניה מעל ₪199',
        '1+1 על מוצרי טיפוח',
        'עד 50% הנחה על מארזים מיוחדים',
        'הנחות לקראת סוף עונה',
        'משלוח תוך 5-7 ימי עסקים'
    ];

    useEffect(() => {
        const interval = setInterval(() => {
            setPromoIndex((prev) => (prev + 1) % promotions.length);
        }, 6000);
        return () => clearInterval(interval);
    }, []);
    const sighnOut = () => {
        localStorage.clear()
        navigate("/")

    }

    const promoText = promotions[promoIndex];
     
    const roles = localStorage.getItem("roles")
    if (!roles)
        return (<>

            <div className="promo-bar">
                <div key={promoIndex} className="slide-text">
                    {promoText}
                </div>
            </div>
            <div className="navbar-container">
                <div className="navbar">
                    <Link to="/" className="logo"><img src="/לוגו.webp" style={{ width: "130px", height: "auto" }} alt="Logo"></img></Link>
                    <div className="nav-right">
                        <Link to="/הכל" className="nav-link">הכל</Link>
                        <Link to="/getCategory/בישום" className="nav-link">בשמים</Link>
                        <Link to="/getCategory/קרמים" className="nav-link">קרמים</Link>
                        <Link to="/getCategory/נרות" className="nav-link">נרות</Link>
                        <Link to="/getCategory/סבונים" className="nav-link">סבונים</Link>
                        <Link to="/getCategory/מתנות" className="nav-link">מתנות</Link>
                        <Link to="/getCategory/אחר" className="nav-link">אחר</Link>
                    </div>

                    <div className="nav-left">

                        <Link to="/login" className="icon-button">
                            <Button icon="pi pi-user" className="p-button-text p-button-plain" />
                        </Link>

                        <Link to="/register" className="icon-button">
                            <Button icon="pi pi-user-plus" className="p-button-text p-button-plain" />
                        </Link>
                        {/* <Link >
                            <Button label="התנתקות"icon="pi pi-sign-out"className="p-button-danger p-button-text"onClick={sighnOut} />
                        </Link> */}
                    </div>
                </div>
            </div>
        </>);
 const userName=localStorage.getItem("userName")


    if (roles === "Admin")
        return (<>

            <div className="promo-bar">
                <div key={promoIndex} className="slide-text">
                    {promoText}
                </div>
            </div>
            <div className="navbar-container">
                <div className="navbar">
                    <Link to="/" className="logo"><img src="/לוגו.webp" style={{ width: "130px", height: "auto" }} alt="Logo"></img></Link>
                    <div className="nav-right">
                        <Link to="/הכל" className="nav-link">הכל</Link>
                        <Link to="/getCategory/בישום" className="nav-link">בשמים</Link>
                        <Link to="/getCategory/קרמים" className="nav-link">קרמים</Link>
                        <Link to="/getCategory/נרות" className="nav-link">נרות</Link>
                        <Link to="/getCategory/סבונים" className="nav-link">סבונים</Link>
                        <Link to="/getCategory/מתנות" className="nav-link">מתנות</Link>
                        <Link to="/getCategory/אחר" className="nav-link">אחר</Link>
                    </div>

                    <div className="nav-left">
                        <Link to="/basket" className="icon-button">
                            <Button icon="pi pi-shopping-cart" className="p-button-text p-button-plain" />
                        </Link>

                        <Link to="/DeleteProducte" className="icon-button">
                            <Button icon="pi pi-lock" className="p-button-text p-button-plain" />
                        </Link>

                        <Link to="/login" className="icon-button">
                            <Button icon="pi pi-user" className="p-button-text p-button-plain" />
                            <Button label={userName} className="p-button-text p-button-plain" />
                        </Link>
                        <Link to="/register" className="icon-button">
                            <Button icon="pi pi-user-plus" className="p-button-text p-button-plain" />
                        </Link>
                        
                        <Link >
                            <Button
                                label="התנתקות"
                                icon="pi pi-sign-out"
                                className="p-button-danger p-button-text"
                                onClick={sighnOut}
                            />
                        </Link>
                     

                              
                    </div>
                </div>
            </div>
        </>);
    else
        return (<>

            <div className="promo-bar">
                <div key={promoIndex} className="slide-text">
                    {promoText}
                </div>
            </div>
            <div className="navbar-container">
                <div className="navbar">
                    <Link to="/" className="logo"><img src="/לוגו.webp" style={{ width: "130px", height: "auto" }} alt="Logo"></img></Link>
                    <div className="nav-right">
                        <Link to="/הכל" className="nav-link">הכל</Link>
                        <Link to="/getCategory/בישום" className="nav-link">בשמים</Link>
                        <Link to="/getCategory/קרמים" className="nav-link">קרמים</Link>
                        <Link to="/getCategory/נרות" className="nav-link">נרות</Link>
                        <Link to="/getCategory/סבונים" className="nav-link">סבונים</Link>
                        <Link to="/getCategory/מתנות" className="nav-link">מתנות</Link>
                        <Link to="/getCategory/אחר" className="nav-link">אחר</Link>
                    </div>

                    <div className="nav-left">
                        <Link to="/basket" className="icon-button">
                            <Button icon="pi pi-shopping-cart" className="p-button-text p-button-plain" />
                        </Link>


                        <Link to="/login" className="icon-button">
                            <Button icon="pi pi-user" className="p-button-text p-button-plain" />
                            <Button label={userName} className="p-button-text p-button-plain" />
                        </Link>

                        <Link to="/register" className="icon-button">
                            <Button icon="pi pi-user-plus" className="p-button-text p-button-plain" />
                        </Link>
                        <Link >
                            <Button label="התנתקות" icon="pi pi-sign-out" className="p-button-danger p-button-text" onClick={sighnOut} />
                        </Link>
                    </div>
                </div>
            </div>
        </>);
}
