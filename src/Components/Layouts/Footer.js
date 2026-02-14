import React,{useState , useEffect} from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { Link } from 'react-router-dom';


const Footer = () => {
  const [isVisible, setIsVisible] = useState(false);
    const scrollTop=() => {
        window.scrollTo({
          top:0,
          behavior:"smooth",
        });
    };
    const listenToScroll=()=>{
      let heightToHidden=250;
      const windowScroll=document.body.scrollTop|| document.documentElement.scrollTop;
      windowScroll >heightToHidden ? setIsVisible(true):setIsVisible(false);
    }
    useEffect (()=>{
      window.addEventListener("scroll",listenToScroll);
    })
  return (
    <>
    
    <footer>
      <Container>
        <Row>
          <Col sm={6} lg={3} className='mb-4 mb-lg-0'>
          <div className='text-center'>
            <h5>Location</h5>
            <p>5505 Waterford District</p>
            <p>Dr, Miami, FL 33126</p>
            <p>United States</p>
          </div>
          </Col>
          <Col sm={6} lg={3} className='mb-4 mb-lg-0'>
          <div className='text-center'>
            <h5>Working Hours</h5>
            <p>Mon-Fri: 9:00AM - 10:00PM</p>
            <p>Mon-Fri: 9:00AM - 10:00PM</p>
            <p>Sunday: 12:00PM - 5:00PM</p>
          </div>
          </Col>
          <Col sm={6} lg={3} className='mb-4 mb-lg-0'>
          <div className='text-center'>
            <h5>Order Now</h5>
            <p>Order Now & Enjoy Fresh Burgers!</p>
            <p>
              <Link to="tel:9998887777" className="calling">
              999-888-7777
              </Link>
            </p>
          </div>
          </Col>
          <Col sm={6} lg={3} className='mb-4 mb-lg-0'>
          <div className='text-center'>
            <h5>Follow us</h5>
            <p>Follow us on social media for fun, food, and more!</p>
            <p>
              <ul className='list-unstyled text-center mt-2'>
              <li> 
                <Link to="/">
                <i class="bi bi-facebook"></i>
                </Link>
                </li> 
                <li> 
                <Link to="/">
                <i class="bi bi-twitter-x"></i>
                </Link>
                </li> 
                <li> 
                <Link to="/">
                <i class="bi bi-instagram"></i>
                </Link>
                </li> 
                <li> 
                <Link to="/">
                <i class="bi bi-youtube"></i>
                </Link>
                </li> 
              </ul>
            </p>
          </div>
          </Col>
        </Row>
        <Row className='copy_right'>
          <Col>
          <div>
            <ul className='list-unstyled text-center mb-0'>
              <li>
                <Link to="/">
                   All Rights Reserved
                </Link>
              </li>
              <li>
                <Link to="/">
                 About Us
                </Link>
              </li>
              <li>
                <Link to="/">
                 Terms Of Use
                </Link>
              </li>
              <li>
                <Link to="/">
                  Privacy Policy
                  </Link>
              </li>
            </ul>
          </div>
          </Col>
        </Row>
      </Container>
    </footer>
    {isVisible && (
      <div className='scroll_top' onClick={scrollTop}>
        <i class="bi bi-arrow-up"></i>
      </div>
  )}
    </>
  )
}

export default Footer;
