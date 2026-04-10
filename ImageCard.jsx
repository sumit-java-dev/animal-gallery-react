import React from "react";
import './Imagescardgal.css';   // CSS file for styling

function ImageCard(props) {
    return (
        <div className="card">   {/* card container */}

            <img 
                src={props.img}        // image coming from props
                alt={props.title}      // alt text (image name)
            />

            <h3>
                 {props.title}  {/* dynamic title */}
            </h3>

        </div>
    )
}

export default ImageCard;