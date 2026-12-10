import React, { Component } from 'react';
import './Board.css';
import Location from './Location';
import Degrees from './Degrees';
import Conditions from './Conditions';
import FeelsLike from './FeelsLike';
import GeneralInfo from './GeneralInfo';

export class Board extends Component {
  constructor(props) {
    super(props);
    this.state = {
      spinner: 'Loading weather info...',
      location: 'Amsterdam',
      data: null,
      error: null,
    };
    this.handleSubmit = this.handleSubmit.bind(this);
  }

  handleSubmit(event) {
    event.preventDefault();
    const location = this.element.value.trim();
    if (!location) return;
    if (location === this.state.location) this.getWeather(location);
    else this.setState({ location });
  }

  getWeather(location) {
    return this.fetchData(`/api/weather/${encodeURIComponent(location)}`);
  }

  componentDidMount() {
    this.getWeather(this.state.location);
  }

  componentDidUpdate(prevProps, prevState) {
    if (prevState.location !== this.state.location) {
      this.getWeather(this.state.location);
    }
  }

  fetchData = (url) => {
    const requestId = this.requestId = (this.requestId || 0) + 1;
    this.setState({ error: null });
    fetch(url)
      .then((res) => res.json())
      .then((data) => {
        if (!data.current || !data.location) throw new Error("Weather unavailable");
        if (requestId === this.requestId) this.setState({ data, error: null });
      })
      .catch(() => {
        if (requestId === this.requestId) this.setState({ error: "Weather information unavailable. Please try again later." });
      });
  }
  
  render() {

    if (!this.state.data && !this.state.error) {
      return (
        <div className="loading">
          <p>{this.state.spinner}</p>
        </div>
      )
    }

// TO BE REFACTORED
    if (this.state.data) {
    if (this.state.data.current.weather_descriptions.toString() === 'Partly cloudy') {
      document.body.style.backgroundColor = "#779ECB";
    } else if (this.state.data.current.weather_descriptions.toString() === 'Clear') {
        document.body.style.backgroundColor = "#003E7C";
    } else if (this.state.data.current.weather_descriptions.toString() === 'Sunny') {
        document.body.style.backgroundColor = "#0d0d85";
    } else if (this.state.data.current.weather_descriptions.toString() === 'Light Rain Shower') {
        document.body.style.backgroundColor = "#648A8D";
    } else document.body.style.backgroundColor = "black";
    }

    return (
      <div className="board">
        {this.state.data && <div className="main-info">
          <div className="table-row">
            <Location data={this.state.data.location} />
            <Degrees data={this.state.data.current} />
          </div>
          <div className="table-row">
            <Conditions data={this.state.data.current} />
            <FeelsLike data={this.state.data.current} />
            <GeneralInfo data={this.state.data.current} />
          </div>
        </div>}
        {this.state.error && <p role="alert">{this.state.error}{this.state.data ? " Showing previous weather results." : ""}</p>}
        <div className="user-input">
          <form onSubmit={this.handleSubmit}>
            <label>
              <input type="text" placeholder="take me somewhere" className="text-field" ref={el => { this.element = el; }} />
            </label>
            <input type="submit" className="submit-button" value="GO" />
          </form>
        </div>

      </div>
    )
  }
};

export default Board;
