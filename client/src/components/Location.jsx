import React, { Component } from 'react';
import './Location.css';

export class Location extends Component {
  render() {

    return (
      <div className="location-container">
        <span className="city">
          {this.props.data.name}
        </span>
        <br></br>
        <span className="country">
          {this.props.data.country.toUpperCase()}
        </span>
      </div>
    )
  }
};

export default Location;
