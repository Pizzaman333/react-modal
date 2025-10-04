import React, { Component } from "react";
import styles from "./counters.module.scss";

// shouldComponentUpdate usecase, parent updates constantly, but not children
class CounterItem extends Component {
  shouldComponentUpdate(nextProps) {
    return nextProps.value !== this.props.value; // So it only increments when the value is increased (not every time the parent component does), at least I think so :D;
  }

  render() {
    const { value } = this.props;
    const isEven = value % 2 === 0;

    return (
      <div className={styles.counterItem}>
        <p>
          <strong>Value:</strong> {value} ({isEven ? "Even" : "Odd"})
        </p>
      </div>
    );
  }
}

class CounterList extends Component {
  state = {
    counters: [0, 1, 2],
    timer: 0,
  };

  componentDidMount() {
    this.interval = setInterval(() => {
      this.setState((prevState) => ({
        timer: (prevState.timer + 1) % 10,
      }));
    }, 1000);
  }

  componentWillUnmount() {
    clearInterval(this.interval);
  }

  incrementCounter = (index) => {
    this.setState((prevState) => {
      const updated = [...prevState.counters];
      updated[index] += 1;
      return { counters: updated };
    });
  };

  render() {
    const { counters, timer } = this.state;
    const progressWidth = `${(timer / 10) * 100}%`;

    return (
      <div className={styles.counterContainer}>
        <h2>Counter List</h2>

        <div className={styles.progressContainer}>
          <div
            className={styles.progressBar}
            style={{ width: progressWidth }}
          ></div>
          <span className={styles.timerText}>{timer}s</span>
        </div>

        {counters.map((value, index) => (
          <div key={index} className={styles.counterRow}>
            <CounterItem value={value} />
            <button onClick={() => this.incrementCounter(index)}>
              Increment #{index + 1}
            </button>
          </div>
        ))}
      </div>
    );
  }
}

export default CounterList;
