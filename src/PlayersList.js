import React from 'react';
import Player from './Player';
import players from './players';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';

const PlayersList = () => {
    return (
        <Container>
            <Row className="justify-content-md-center">
                {players.map((player, index) => (
                    <Col key={index} sm={12} md={6} lg={4} className="mb-4 d-flex justify-content-center">
                        <Player {...player} />
                    </Col>
                ))}
            </Row>
        </Container>
    );
};

export default PlayersList;
