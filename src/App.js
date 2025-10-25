import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

import './App.css';

class Drum extends React.Component
{
  constructor(props)
  {
    super(props);
    this.state=
    {
      display:''
    };
    this.handleClick=this.handleClick.bind(this);
  }
  
  componentDidMount() {
    // Add event listener for keydown events
    window.addEventListener('keydown', this.handleKeyDown);
    this.setState({display:'Hello there'});
  }
  
  componentWillUnmount() {
    window.removeEventListener('keydown', this.handleKeyDown);
  }
  
   handleKeyDown = (event) => {
    const triggerKey = event.key.toUpperCase();
    const drumPadElement = document.getElementById(triggerKey);
   
    if (drumPadElement) {      
        drumPadElement.currentTime = 0;
        drumPadElement.play();
        const soundName = drumPadElement.getAttribute('data-soundname');
        console.log(soundName);
        this.setState({display: soundName});
    }
  };
  
  handleClick(event)
  {
    const audioElement = event.target.querySelector('audio');
    audioElement.play();
    this.setState({display: event.target.id});
    //console.log(this.state.display);
  }
  
  render()
  {
    return(
        <div id="drum-machine">
          <h1 id="title">Drum Machine</h1>
          <div id="content">
          <div className="container" id="drum-buttons"  onKeyDown={this.handleKeyDown}>
            <div id="row1" className="row">
              <div className="col-1"/><button className="drum-pad col-3" id="heater-1" onClick={this.handleClick}>Q<audio src="https://s3.amazonaws.com/freecodecamp/drums/Heater-1.mp3" className="clip" id="Q" autoPlay="false" data-soundname="heater-1"/></button><div className="col-1"/>
              <button className="drum-pad col-3" id="heater-2" onClick={this.handleClick}>W<audio src="https://s3.amazonaws.com/freecodecamp/drums/Heater-2.mp3" className="clip" id="W" autoPlay="false" data-soundname="heater-2"/></button><div className="col-1"/>
              <button className="drum-pad col-3" id="heater-3" onClick={this.handleClick}>E<audio src="https://s3.amazonaws.com/freecodecamp/drums/Heater-3.mp3" className="clip" id="E" autoPlay="false" data-soundname="heater-3"/></button>
            </div>
            <div className="row">
              <div className="col-12 mt-3"></div> {/* Empty row for gap */}
            </div>
            <div id="row2" class="row">
              <div className="col-1"/><button className="drum-pad col-3" id="heater-4" onClick={this.handleClick}>A<audio src="https://s3.amazonaws.com/freecodecamp/drums/Heater-4_1.mp3" className="clip" id="A" autoPlay="false" data-soundname="heater-4"/></button>
              <div className="col-1"/><button className="drum-pad col-3" id="clap" onClick={this.handleClick}>S<audio src="https://s3.amazonaws.com/freecodecamp/drums/Heater-6.mp3" className="clip" id="S" autoPlay="false" data-soundname="clap"/></button>
              <div className="col-1"/><button className="drum-pad col-3" id="open-hh" onClick={this.handleClick}>D<audio src="https://s3.amazonaws.com/freecodecamp/drums/Dsc_Oh.mp3" className="clip" id="D" autoPlay="false" data-soundname="open-hh"/></button>
            </div>
            <div className="row">
              <div className="col-12 mt-3"></div> {/* Empty row for gap */}
            </div>
            <div id="row3" class="row">
              <div className="col-1"/><button className="drum-pad col-3" id="kick-n-hat" onClick={this.handleClick}>Z<audio src="https://s3.amazonaws.com/freecodecamp/drums/Kick_n_Hat.mp3" className="clip" id="Z" autoPlay="false" data-soundname="kick-n-hat"/></button>
              <div className="col-1"/><button className="drum-pad col-3" id="kick" onClick={this.handleClick}>X<audio src="https://s3.amazonaws.com/freecodecamp/drums/RP4_KICK_1.mp3" className="clip" id="X" autoPlay="false" data-soundname="kick"/></button>
              <div className="col-1"/><button className="drum-pad col-3" id="closed-hh" onClick={this.handleClick}>C<audio src="https://s3.amazonaws.com/freecodecamp/drums/Cev_H2.mp3" className="clip" id="C" autoPlay="false" data-soundname="closed-hh"/></button>
            </div>
          </div>
          <br/>
          <div id="display">{this.state.display}</div>
        </div>
        </div>
    
    );
  }
}

export default Drum;