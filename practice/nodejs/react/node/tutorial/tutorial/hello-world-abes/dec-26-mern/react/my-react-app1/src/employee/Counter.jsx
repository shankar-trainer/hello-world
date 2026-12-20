import { Component } from "react";

class Counter extends Component {
    constructor() {
        super()
        this.state = {
            c: 1,
            timecount: 1,
            time: new Date().toLocaleTimeString()
        }
        this.clock();
    }
    increment = () => {
        this.setState({
            c: this.state.c + 1
        })
    }
    decrement = () => {
        this.setState({
            c: this.state.c - 1
        })
    }

    timer = () => {
        setInterval(() => {
            this.setState({
                timecount: this.state.timecount + 1
            })
        }, 1000)
    }
    clock = () => {
        setInterval(() => {
            this.setState({
                time: new Date().toLocaleTimeString()
            })
        }, 1000)
    }
    render() {
        return (
            <div className="container row">
                <div className="col border-primary
             text-light bg-dark p-5 m-5 w-25">
                    Count is {this.state.c}
                    <input type="button"
                        onClick={this.increment} value="increment"
                        className="btn btn-primary ms-5"
                    ></input>
                </div>

                <div className="col border-primary
             text-light bg-success p-5 m-5 w-25">
                    Count is {this.state.c}
                    <input type="button"
                        onClick={this.decrement} value="decrement"
                        className="btn btn-primary ms-5"
                    ></input>

                </div>
                <div className="col border-primary
             text-light bg-success p-5 m-5 w-25">
                    Timer is {this.state.timecount}
                    <input type="button"
                        onClick={this.timer} value="start timer"
                        className="btn btn-primary ms-5"
                    ></input>
                </div>
                <div className="col border-primary
             text-light bg-success p-5 m-5 w-25">
                    Time is {this.state.time}
                </div>
            </div>
        )
    }
}
export default Counter;