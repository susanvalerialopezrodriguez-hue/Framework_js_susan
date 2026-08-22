import React, {Component} from 'react';

class Navigation extends Component {
    render () {
        return (
            <nav className="navbar navbar-drak bg-dark">
                <a href="" className="text-white">
                   {this.props.menu}
                </a>
            </nav>
        );
    }
}

export default Navigation;