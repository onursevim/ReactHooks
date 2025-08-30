import React from 'react';
import ReactDOM from 'react-dom/client';

class Car extends React.Component{

    constructor(props){
        super(props);
        this.state = {
            color:this.props.color
            
        }
    }
    changeColor = () => {
        this.setState({color:"pink"})
    }; 

    render(){
        return( 
        <div>
        <h2>Hi i am {this.state.color} car</h2>
        <button type ="button" onClick = {this.changeColor}>Change Color</button>
        </div>
       )
    }

}
export default Car;