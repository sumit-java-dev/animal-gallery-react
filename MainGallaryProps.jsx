import React from "react";
import ImageCard from "./ImageCard";

// images import (local folder se)
import img1 from '../Images/n1.jpg';
import img2 from '../Images/n2.jpg';
import img3 from '../Images/n3.jpg';
import img4 from '../Images/n4.jpg';
import img5 from '../Images/n5.jpg';
import img6 from '../Images/n6.jpg';

function MainGallaryProps() {
    return (
        <>
            <h1 className="heading">Animal Image Gallery</h1>
            <div className="cardscomp">                                    {/* container for all cards */}
                <ImageCard img={img1} title="Rabbit" />
                <ImageCard img={img2} title="Lion" />
                <ImageCard img={img3} title="Bird" />
                <ImageCard img={img4} title="Swan" />    
                <ImageCard img={img5} title="Parrot" />   
                <ImageCard img={img6} title="Deer" />     

            </div>
        </>
    )
}

export default MainGallaryProps;