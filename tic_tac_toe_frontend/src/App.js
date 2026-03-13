/**
 * @fileoverview App entry UI.
 */

import React from 'react';
import './App.css';
import TicTacToe from './features/ticTacToe/TicTacToe';

// PUBLIC_INTERFACE
/**
 * Root application component.
 * @return {JSX.Element}
 */
function App() {
    return (
        <div className="App">
            <TicTacToe />
        </div>
    );
}

export default App;
