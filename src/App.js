import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import PlayersList from './PlayersList';
import Container from 'react-bootstrap/Container';
import './App.css';

function App() {
  return (
    <div className="App">
      <Container>
        <h1 className="title text-center py-5">
          FIFA Ultimate Team
        </h1>
        <PlayersList />
      </Container>
    </div>
  );
}

export default App;
