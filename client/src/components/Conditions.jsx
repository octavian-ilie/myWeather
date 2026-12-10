import React, { Component } from 'react';
import './Conditions.css';

export class Conditions extends Component {
  render() {
    return (
      <div className="conditions">
        {this.props.data.weather_descriptions}
        <br></br><br></br>
      </div>
    )
  }
};

export default Conditions;
