/**
 * @fileoverview A single square in the Tic Tac Toe grid.
 */

import React from 'react';

/**
 * Square button.
 * @param {{
 *   value: (?string),
 *   onClick: function(),
 *   disabled: boolean,
 *   isWinningSquare: boolean,
 *   index: number,
 * }} props
 * @return {JSX.Element}
 */
function Square(props) {
    const {value, onClick, disabled, isWinningSquare, index} = props;

    const className = [
        'ttt-square',
        isWinningSquare ? 'ttt-square--win' : '',
        value === 'X' ? 'ttt-square--x' : '',
        value === 'O' ? 'ttt-square--o' : '',
    ]
        .filter(Boolean)
        .join(' ');

    return (
        <button
            type="button"
            className={className}
            onClick={onClick}
            disabled={disabled}
            aria-label={`Square ${index + 1}${value ? `: ${value}` : ''}`}
        >
            <span className="ttt-square__value" aria-hidden="true">
                {value || ''}
            </span>
        </button>
    );
}

export default Square;
