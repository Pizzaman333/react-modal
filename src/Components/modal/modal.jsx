import { Component } from "react";
import styles from "./modal.module.scss";

const facts = [
  "Bananas are berries, but strawberries are not.",
  "Octopuses have three hearts and blue blood.",
  "A bolt of lightning contains enough energy to toast 100,000 slices of bread.",
  "Honey never spoils. Archaeologists have found edible honey in ancient Egyptian tombs.",
  "The Eiffel Tower can grow over 6 inches taller during hot days due to thermal expansion.",
  "There are more stars in the universe than grains of sand on all the Earth’s beaches.",
  "Sharks existed before trees — by about 200 million years.",
  "Wombat poop is cube-shaped.",
  "The human nose can detect over 1 trillion different scents.",
  "Sloths can hold their breath longer than dolphins can.",
  "The word 'robot' comes from a Czech word meaning 'forced labor'.",
  "Some cats are allergic to humans.",
  "In Switzerland, it's illegal to own just one guinea pig — they get lonely!",
  "The longest hiccuping spree lasted 68 years.",
  "A cloud can weigh over a million pounds.",
  "Sea otters hold hands when they sleep to keep from drifting apart.",
  "The M’s in M&Ms stand for ‘Mars’ and ‘Murrie’.",
  "You can hear a blue whale's heartbeat from 2 miles away.",
  "Scotland’s national animal is the unicorn."
];

class Modal extends Component {
  state = {
    shouldRender: false,
    isClosing: false,
    secondsPassed: 0,
  };
  timerId = null;
  intervalId = null;
  countdownSeconds = 10;

  componentDidMount() {
    document.addEventListener("keydown", this.handleKeyDown);
  }

  componentWillUnmount() {
    document.removeEventListener("keydown", this.handleKeyDown);
    this.clearTimers();
  }

  componentDidUpdate(prevProps) {
    if (!prevProps.isModalOpen && this.props.isModalOpen) {
      this.setState(
        { shouldRender: true, isClosing: false, secondsPassed: 0 },
        this.startTimers
      );
    }

    if (prevProps.isModalOpen && !this.props.isModalOpen) {
      this.setState({ isClosing: true });
      this.clearTimers();
      setTimeout(() => {
        this.setState({ shouldRender: false, isClosing: false });
      }, 300);
    }
  }

  handleBackdropClick = (event) => {
    if (event.target === event.currentTarget) {
      this.props.onModalClose();
    }
  };

  handleKeyDown = (event) => {
    if (event.key === "Escape" && this.props.isModalOpen) {
      this.props.onModalClose();
    }
  };

  handleSubmit = (e) => {
    e.preventDefault();
    this.props.onModalClose();
  };

  startTimers = () => {
    this.clearTimers(); 
    this.setState(   { secondsPassed: 0 });

    this.timerId = setTimeout(() => {
      alert("Fun fact: " + facts[Math.floor(Math.random() * facts.length)]);
      this.clearTimers();
      this.startTimers();
    }, this.countdownSeconds * 1000);

    this.intervalId = setInterval(() => {
      this.setState((prevState) => ({
        secondsPassed: prevState.secondsPassed + 1,
      }));
    }, 999);
  };

  clearTimers = () => {
    if (this.timerId) clearTimeout(this.timerId);
    if (this.intervalId) clearInterval(this.intervalId);
    this.timerId = null;
    this.intervalId = null;
  };

  render() {
    const { shouldRender, isClosing, secondsPassed } = this.state;
    if (!shouldRender) return null;

    const progressPercent = Math.min(
      (secondsPassed / (this.countdownSeconds - 1)) * 100,
      100
    );

    return (
      <div
        className={`${styles.backdrop} ${
          isClosing ? styles.fadeOut : styles.fadeIn
        }`}
        onClick={this.handleBackdropClick}
      >
        <form className={styles.modal} onSubmit={this.handleSubmit}>
          <button
            type="button"
            className={styles.cross}
            onClick={this.props.onModalClose}
          >
            ×
          </button>
          <h2>Please log in</h2>
          <input type="text" placeholder="Enter your email" required />
          <input type="password" placeholder="Enter your password" required />
          <button type="submit">Submit</button>

          <div className={styles.progressContainer}>
            <div
              className={styles.progressBar}
              style={{ width: `${progressPercent}%` }}
            ></div>
            <span className={styles.timerText}>
              {this.countdownSeconds - secondsPassed}s left
            </span>
          </div>
        </form>
      </div>
    );
  }
}

export default Modal;
