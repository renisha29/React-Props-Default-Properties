import React, { Component } from 'react';

// Class component
class App extends Component {

    // Constructor to initialize state
    constructor(props) {
        super(props);

        this.state = {
            message: "Welcome to React"
        };
    }

    // Method to display message using this keyword
    displayMessage = () => {
        alert(this.state.message);
    };

    render() {
        return (
            <div>

                <h2>React Props, Default Props
                    and This Operator</h2>

                {/* Accessing props */}
                <h3>Student Details</h3>
                <p>Name: {this.props.name}</p>
                <p>Age: {this.props.age}</p>

                {/* Accessing state using this */}
                <p>Message: {this.state.message}</p>

                {/* Calling method using this */}
                <button onClick={this.displayMessage}>
                    Click Me
                </button>

            </div>
        );
    }
}

// Default properties
App.defaultProps = {
    name: "Unknown",
    age: 18
};

// Export component
export default App;