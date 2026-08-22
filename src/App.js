import React, {Component} from 'react';
import logo from './logo.svg';
import './App.css';
import Navigation from './components/Navigation';

class App extends Component {
  render() {
    return (
      <div className="App">
        <Navigation menu="inicio"/>
        <Navigation menu="Quienes somos"/>
        <Navigation menu="Catalogo"/>
        <Navigation menu="Contactenos"/>
         
        <img src={logo} className="App-logo" alt="logo" />
      </div>
    );
  }
}

export default App;