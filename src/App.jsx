import { Component } from "react";
import Modal from "./Components/modal/modal";
import CounterList from "./Components/counters/Counters";
import styles from "./App.module.scss";

class App extends Component {
  state = {
    isModalOpen: false,
  };

  componentDidMount() {
  }

  openModal = () => {
    this.setState({ isModalOpen: true });
  };

  closeModal = () => {
    this.setState({ isModalOpen: false });
  };

  render() {
    return (
      <div className={styles.container}>
        <button
          type="button"
          onClick={this.openModal}
          className={styles.button}
        >
          Log in
        </button>
        <Modal
          isModalOpen={this.state.isModalOpen}
          onModalClose={this.closeModal}
        />
        <CounterList />
      </div>
    );
  }
}

export default App;
