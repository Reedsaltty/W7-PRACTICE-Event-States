import React from "react";
import { useState } from "react";
import { BsArrowLeftCircleFill, BsArrowRightCircleFill } from "react-icons/bs";

export const Carousel = ({ images }) => {
  /* You will need to  use  state to mnage the current image */
  const [image, setImage] = useState(0);


  /* You will need to hanle the click on left and right button */
  function handleLeft(){
    setImage(Number(image === 0 ? images.length - 1 : image -1 )); 
  }
  function handleRight(){
    setImage(Number(image === images.length - 1 ? 0 : image + 1) ); 
  }


  /* You will need to manage the cases when we are on the last image or first image*/

  return (
    <div className="carousel">
      <BsArrowLeftCircleFill className="arrow arrow-left" onClick={handleLeft} />

      {/* YOu will need to display the current image, not the first one.. */}
      <img src={images[image].src} alt={images[image].alt} className="slide" />

      <BsArrowRightCircleFill className="arrow arrow-right" onClick={handleRight} />
    </div>
  );
};
