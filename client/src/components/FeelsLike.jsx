import React, { Component } from 'react';
import './FeelsLike.css';

export class FeelsLike extends Component {
  render() {
    return (
      <div className="feelslike">
        Feels like: {this.props.data.feelslike}
      </div>
    )
  }
};

export default FeelsLike;
