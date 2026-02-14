import React from 'react'
import { Container, Row, Col } from 'react-bootstrap';
import Burger from "../../assets/hero/hero-2.png";
import "../../styles/HomeStyle.css";
import { Link } from 'react-router-dom';

const Section1 = () => {
  return (
    <section className='hero_section'>
        <Container>
            <Row>
                <Col lg={7} className='mb-5 mb-lg-0'>
                <div className='position-relative'>
                    <img src={Burger} className='img-fluid' alt='Hero' />
                    <div className='price_badge'>
                        <div className='badge_text'>
                            <h4 className='h2_xs'>Only</h4>
                            <h4 className='h3_lg'>$6.99</h4>
                        </div>
                    </div>
                </div>
                </Col>
                <Col lg={5}>
                <div className='hero_text text-center'>
                    <h1 className='text-white'>New Burger</h1>
                    <h2 className="text-white">With Onion</h2>
                    <p className='text-white pt-2 pb-4'>
                        Sink your teeth into burgers that redefine flavor!
                        Our handcrafted burgers are made with juicy, premium-quality patties,
                         fresh bakery buns, and farm-fresh toppings, all perfectly layered to 
                         deliver an unforgettable bite. Whether you crave classic comfort or bold
                          new flavors, every burger is grilled to perfection and served hot—because 
                          you deserve nothing but the best.
                    </p>
                </div>
                <Link to="/" className="btn order_now"> Order Now</Link>
                </Col>
            </Row>
        </Container>
    </section>
  )
}

export default Section1
