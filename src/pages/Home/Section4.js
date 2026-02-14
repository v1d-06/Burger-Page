import React from "react";
import { Container, Row, Col } from 'react-bootstrap';
import PrmotionImage from "../../assets/promotion/pro.png";

function Section4(){
    return(
        <>
        <section className="promotion_section">
            <Container>
                <Row className="align-items-center">
                    <Col lg={6} className="text-center mb-5 mb-lg-0">
                    <img src={PrmotionImage} className="img-fluid" alt="Promotion"/>
                    </Col>
                    <Col lg={6} className="px-5">
                    <h2>Nothing brings people together like a good burger</h2>
                    <p>
                        Our shop was created with one goal: to serve burgers that stand out in quality and taste.
                    </p>
                    <ul>
                        <li>
                            <p>
                               We serve fresh, premium-quality burgers made with carefully selected ingredients and cooked to perfection.</p>
                        </li>
                        <li>
                            <p>
                                Our original recipes and signature flavors make every burger unique and unforgettable. </p>
                        </li>
                        <li>
                            <p>
                              We offer fast, friendly service and quick delivery to ensure a great experience every time.</p>
                        </li>
                    </ul>
                    </Col>
                </Row>
            </Container>
        </section>
        {/* BG Parallax*/}
        <section className="bg_parallax_scroll"></section>
        </>
    )
}
export default Section4;