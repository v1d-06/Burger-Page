import React from 'react';
import { Container, Row, Carousel } from 'react-bootstrap';
import User1 from "../../assets/blog/review-author-1.jpg";
import User2 from "../../assets/blog/review-author-2.jpg";
import User3 from "../../assets/blog/review-author-3.jpg";
import User4 from "../../assets/blog/review-author-5.jpg";


function Section6 (){
  return (
    <section className='blog_section'>
        <Container>
            <Row>
            <Carousel>
                    <Carousel.Item>
                      <Carousel.Caption>
                        <div className='user_img'>
                            <img src={User1} className='img-fluid' alt='User-1'/>
                          </div>
                          <p>
                            " Etiam sapien sem at sagittis congue augue massa varius
                  sodales sapien undo tempus dolor egestas magna suscipit magna
                  tempus aliquet porta sodales augue suscipit luctus neque "
                          </p>
                          <div className="item_rating mb-2">
                            <i className='bi bi-star-fill'></i>
                            <i className='bi bi-star-fill'></i>
                            <i className='bi bi-star-fill'></i>
                            <i className='bi bi-star-fill'></i>
                            <i className='bi bi-star-fill'></i>
                          </div>
                          <h5>
                            BY AMELIE NEWLOVE
                          </h5>
                      </Carousel.Caption>
                    </Carousel.Item>
                     <Carousel.Item>
                      <Carousel.Caption>
                        <div className='user_img'>
                            <img src={User2} className='img-fluid' alt='User-2'/>
                          </div>
                          <p>
                            " “I’ve tried many burger places, but this one truly stands out. The burgers are always fresh, juicy, and full of flavor. You can really taste the quality of the ingredients, and the delivery is super fast. Highly recommended for anyone who loves great burgers!”</p>
                          <div className="item_rating mb-2">
                            <i className='bi bi-star-fill'></i>
                            <i className='bi bi-star-fill'></i>
                            <i className='bi bi-star-fill'></i>
                            <i className='bi bi-star-fill'></i>
                            <i className='bi bi-star-fill'></i>
                          </div>
                          <h5>
                            BY MAX MAYFIELD
                          </h5>
                      </Carousel.Caption>
                    </Carousel.Item>
                     <Carousel.Item>
                      <Carousel.Caption>
                        <div className='user_img'>
                            <img src={User3} className='img-fluid' alt='User-3'/>
                          </div>
                          <p>
                            “Amazing experience every time! The menu has a great variety, the portions are generous, and everything arrives hot and well-packed. Their signature burgers are a must-try. Definitely my go-to burger spot.”</p>
                          <div className="item_rating mb-2">
                            <i className='bi bi-star-fill'></i>
                            <i className='bi bi-star-fill'></i>
                            <i className='bi bi-star-fill'></i>
                            <i className='bi bi-star-fill'></i>
                            <i className='bi bi-star-fill'></i>
                          </div>
                          <h5>
                            BY STEVE HARRINGTON
                          </h5>
                      </Carousel.Caption>
                    </Carousel.Item>
                     <Carousel.Item>
                      <Carousel.Caption>
                        <div className='user_img'>
                            <img src={User4} className='img-fluid' alt='User-5'/>
                          </div>
                          <p>
                            “Fantastic quality and excellent service. The burgers are cooked perfectly, the buns are soft, and the sauces are delicious. Ordering through the app is easy, and delivery is always on time.”</p>
                          <div className="item_rating mb-2">
                            <i className='bi bi-star-fill'></i>
                            <i className='bi bi-star-fill'></i>
                            <i className='bi bi-star-fill'></i>
                            <i className='bi bi-star-fill'></i>
                            <i className='bi bi-star-fill'></i>
                          </div>
                          <h5>
                            BY NANCY WHEELER
                          </h5>
                      </Carousel.Caption>
                    </Carousel.Item>
                  </Carousel>        
            </Row>
        </Container>
    </section>
  )
}

export default Section6;
