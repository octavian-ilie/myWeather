import React, { Component } from 'react';
import './Degrees.css';

export class Degrees extends Component {
  render() {
    return (
      <div className="temperature">
        {this.props.data.temperature}&#176;
      </div>
    )
  }
};

export default Degrees;
