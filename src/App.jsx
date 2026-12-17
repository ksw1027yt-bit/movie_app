import React from 'react'

class App extends React.Component {
  constructor(props) {
    super(props)
    /* this.state = {
      count: 0,
    } */
    console.log('hello')
  }
  state = {
    count : 0,
  }
  add = () => {
    this.setState(current => ({
      count: current.count + 1,
    }))
  }
  minus = () => {
    this.setState(current => ({
      count: current.count - 1,
    }))
  }
  //컴포넌트가 처음 화면에 그려지면 실행되는 함수
  componentDidMount() {
    console.log('component rendered')
  }
  componentDidUpdate() {
    console.log('I just updated')
  }

  //안녕, 잔혹한 세상아!
  componentWillUnmount() {
    console.log('Goodbye, cruel world')
  }
  render(){
    return (
      <div>
        <h1>The number is: {this.state.count}</h1>
        <button onClick={this.add}>Add</button>
        <button onClick={this.minus}>Minus</button>
      </div>
    )
  }
}
export default App
