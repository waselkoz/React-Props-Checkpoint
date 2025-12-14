import React from 'react';
import Card from 'react-bootstrap/Card';
import PropTypes from 'prop-types';
import './App.css'; // Ensure CSS is imported if not already globally available

const Player = ({ name, team, nationality, jerseyNumber, age, imageUrl }) => {
    return (
        <Card className="fut-card h-100" style={{ width: '18rem', margin: 'auto' }}>
            <div className="card-top">
                <Card.Img variant="top" src={imageUrl} className="player-image" />
            </div>
            <Card.Body className="card-body">
                <Card.Title className="card-title text-center">{name}</Card.Title>
                <ul className="player-stats">
                    <li className="stat-item">
                        <span className="stat-label">Team</span>
                        <span className="stat-value">{team}</span>
                    </li>
                    <li className="stat-item">
                        <span className="stat-label">Nation</span>
                        <span className="stat-value">{nationality}</span>
                    </li>
                    <li className="stat-item">
                        <span className="stat-label">No.</span>
                        <span className="stat-value">{jerseyNumber}</span>
                    </li>
                    <li className="stat-item">
                        <span className="stat-label">Age</span>
                        <span className="stat-value">{age}</span>
                    </li>
                </ul>
            </Card.Body>
        </Card>
    );
};

Player.defaultProps = {
    name: "Unknown Playuh",
    team: "Free Agent",
    nationality: "Earth",
    jerseyNumber: 0,
    age: 18,
    imageUrl: "https://via.placeholder.com/150"
};

Player.propTypes = {
    name: PropTypes.string,
    team: PropTypes.string,
    nationality: PropTypes.string,
    jerseyNumber: PropTypes.number,
    age: PropTypes.number,
    imageUrl: PropTypes.string
}

export default Player;
