import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import Pizza from "../../assets/about/pizza.png";
import Salad from "../../assets/about/salad.png";
import Delivery from "../../assets/about/delivery-bike.png";

const mockData = [
  {
    image: Pizza,
    title: "Original",
    paragraph: `Original flavors. Original recipes. Original experience. Each burger is thoughtfully designed to bring you something new, exciting, and unforgettable. If you’re looking for burgers that stand out from the crowd, you’ve found your place.`,
  },
  {
    image: Salad,
    title: "Qualty Foods",
    paragraph: `From farm-fresh produce to freshly grilled patties, every ingredient is chosen with care to ensure the highest level of quality. No frozen shortcuts, no compromises—just real, wholesome food made fresh for you.`,
  },
  {
    image: Delivery,
    title: "Fastest Delivery",
    paragraph: `Craving a burger? We bring it to your doorstep in record time! Our fast and reliable delivery ensures your burger arrives hot, fresh, and ready to enjoy—just the way it should be.`,
  },
  // Add more mock data objects as needed
];

const Section2 = () => {
  return (
    <>
    <section className='about_section'>
        <Container>
            <Row>
                <Col lg={{span:8, offset:2}} className='text-center'>
                    <h2>The burger tastes better when you eat it with your family</h2>
                    <p>Indulge in gourmet burgers crafted for true food lovers.
                       We combine high-quality ingredients, expert grilling, 
                       and creative recipes to bring you burgers that are rich, juicy, and unforgettable.
                       Elevate your taste experience today.</p>
                <Link to="/" className='btn order_now btn_red'>
                    Explore Full Name
                </Link>
                </Col>
            </Row>
        </Container>
    </section>
    <section className='about_wrapper'>
        <Container>
            <Row className='justify-content-md-center'>{mockData.map((cardData, index)=>(
                <Col md={6} lg={4} className='mb-4 mb-md-0' key={index}>
                    <div className='about_box text-center'>
                      <div className='about_icon'>
                        <img src={cardData.image} 
                        className='img-fluid' alt="icon"/>

                      </div>
                      <h4>{cardData.title}</h4>
                      <p>{cardData.paragraph}</p>
                    </div>
                </Col>
            ))}

            </Row>
        </Container>

    </section>
    </>
  )
}

export default Section2;
