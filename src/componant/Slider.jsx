
import React from 'react'
import Carousel from 'react-bootstrap/Carousel';
import imge from"../assets/imge/1200_1.webp"
import imge1 from'../assets/imge/1200_2.webp'
import imge2 from'../assets/imge/1200_a1a05e84-d80d-4bad-ab02-6cffd84a3c4d.webp'
import style from"../componant/style.module.css"
export default function Slider() {
  return (
    <div>
    
       <Carousel data-bs-theme="dark">
      <Carousel.Item>
        <img 
          className={`${style.img} d-block  ` }
          src={imge}
          alt="First slide"
        />
        <Carousel.Caption>
          <h5>First slide label</h5>
          <p>Nulla vitae elit libero, a pharetra augue mollis interdum.</p>
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item>
        <img
          className="d-block w-100"
          src={imge1}
          alt="Second slide"
        />
        <Carousel.Caption>
          <h5>Second slide label</h5>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item>
        <img
          className="d-block w-100"
          src={imge2}
          alt="Third slide"
        />
        <Carousel.Caption>
          <h5>Third slide label</h5>
          <p>
            Praesent commodo cursus magna, vel scelerisque nisl consectetur.
          </p>
        </Carousel.Caption>
      </Carousel.Item>
    </Carousel>
    </div>
  )
}
