import React, { Component } from 'react';
import './GeneralInfo.css';

export class GeneralInfo extends Component {
  render() {
    return (
      <div className="general-info">
        Pressure: {this.props.data.pressure}
        <br></br>
        Precipitations: {this.props.data.precip}
        <br></br>
        Humidity: {this.props.data.humidity}
        <br></br>
        UV Index: {this.props.data.uv_index}
      </div>
    )
  }
};

export default GeneralInfo;
