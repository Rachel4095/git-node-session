
// import React, { useState, useEffect, useRef } from 'react';
// import { Galleria } from 'primereact/galleria';
// import "./home.css"

// export default function Home() {
//    // const [images, setImages] = useState(null);
//     const responsiveOptions = [
//         {
//             breakpoint: '991px',
//             numVisible: 4
//         },
//         {
//             breakpoint: '767px',
//             numVisible: 3
//         },
//         {
//             breakpoint: '575px',
//             numVisible: 1
//         }
//     ];

//     const imageList = [
//         {
//             itemImageSrc: "/img/סבוןגוף2.jpg",
//             thumbnailImageSrc: "/img/סבוןגוף2.jpg",
//             alt: "סבון גוף 2",
//             title: "סבון גוף"
//         },
//         {
//             itemImageSrc: "/img/קרוסלה.webp",
//             thumbnailImageSrc: "/img/קרוסלה.webp",
//             alt: "קרוסלה",
//             title: "מבצע קרוסלה"
//         },
//         {
//             itemImageSrc: "/img/קרוסלה2.webp",
//             thumbnailImageSrc: "/img/קרוסלה2.webp",
//             alt: "קרוסלה 2",
//             title: "קרוסלה 2"
//         },
//         {
//             itemImageSrc: "/img/סבון3.jpg",
//             thumbnailImageSrc: "/img/סבון3.jpg",
//             alt: "סבון 3",
//             title: "סבון טבעי"
//         },
//         {
//             itemImageSrc: "/img/מתנה2.webp",
//             thumbnailImageSrc: "/img/מתנה2.webp",
//             alt: "מתנה 2",
//             title: "מתנה"
//         },
//         {
//             itemImageSrc: "/img/נר2.webp",
//             thumbnailImageSrc: "/img/נר2.webp",
//             alt: "נר 2",
//             title: "נר ריחני"
//         },
//         {
//             itemImageSrc: "/img/מינרל.webp",
//             thumbnailImageSrc: "/img/מינרל.webp",
//             alt: "מינרל",
//             title: "מלח מינרלי"
//         }
//     ];
//    // setImages(imageList)
    

//     const itemTemplate = (item) => {
//         return <img src={item.itemImageSrc} alt={item.alt} style={{ width: '100%', display: 'block' }} />;
//     }

//     const thumbnailTemplate = (item) => {
//         return <img src={item.thumbnailImageSrc} alt={item.alt} style={{ display: 'block' }} />;
//     }

//     return (
//         <div className="card">
//             {/* <Galleria value={imageList} responsiveOptions={responsiveOptions} numVisible={5} style={{ maxWidth: '640px' }} 
//                 item={itemTemplate} thumbnail={thumbnailTemplate} circular autoPlay transitionInterval={2000} /> */}
//                 <Galleria
//     value={imageList}
//     responsiveOptions={responsiveOptions}
//     numVisible={5}
//     item={itemTemplate}
//     thumbnail={thumbnailTemplate}
//     circular
//     autoPlay
//     transitionInterval={2000}
// />
//         </div>
//     )
// }
        

import React from 'react';
import { Galleria } from 'primereact/galleria';

export default function Home() {
    const responsiveOptions = [
        { breakpoint: '991px', numVisible: 4 },
        { breakpoint: '767px', numVisible: 3 },
        { breakpoint: '575px', numVisible: 1 }
    ];

    const imageList = [
        { itemImageSrc: "/img/סבוןגוף2.jpg", thumbnailImageSrc: "/img/סבוןגוף2.jpg", alt: "סבון גוף 2", title: "סבון גוף" },
        { itemImageSrc: "/img/קרוסלה.webp", thumbnailImageSrc: "/img/קרוסלה.webp", alt: "קרוסלה", title: "מבצע קרוסלה" },
        // { itemImageSrc: "/img/קרוסלה2.webp", thumbnailImageSrc: "/img/קרוסלה2.webp", alt: "קרוסלה 2", title: "קרוסלה 2" },
        { itemImageSrc: "/img/סבון3.jpg", thumbnailImageSrc: "/img/סבון3.jpg", alt: "סבון 3", title: "סבון טבעי" },
        { itemImageSrc: "/img/מתנה2.webp", thumbnailImageSrc: "/img/מתנה2.webp", alt: "מתנה 2", title: "מתנה" },
        { itemImageSrc: "/img/נר2.webp", thumbnailImageSrc: "/img/נר2.webp", alt: "נר 2", title: "נר ריחני" },
        { itemImageSrc: "/img/מינרל.webp", thumbnailImageSrc: "/img/מינרל.webp", alt: "מינרל", title: "מלח מינרלי" }
    ];

    const itemTemplate = (item) => {
        return (
            <img
                src={item.itemImageSrc}
                alt={item.alt}
                style={{
                    width: '100%',
                    height: '400px',          // 💡 גובה קבוע למלבן
                    objectFit: 'cover',
                    display: 'block'
                }}
            />
        );
    }

    const thumbnailTemplate = (item) => {
        return (
            <img
                src={item.thumbnailImageSrc}
                alt={item.alt}
                style={{
                    width: '100%',
                    display: 'block'
                    // 👈 לא נוגעים בגובה כדי לשמור על הגודל המקורי של thumbnails
                }}
            />
        );
    }

    return (
        <div className="card" style={{ maxWidth: '900px', margin: 'auto' }}>
            <Galleria
                value={imageList}
                responsiveOptions={responsiveOptions}
                numVisible={5}
                item={itemTemplate}
                thumbnail={thumbnailTemplate}
                circular
                autoPlay
                transitionInterval={2500}
                style={{ borderRadius: '10px', overflow: 'hidden' }}
            />
        </div>
    );
}
