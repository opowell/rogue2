export const DIRECTIONS = {
  LEFT: {
    key: 'left'
  },
  RIGHT: {
    key: 'right'
  },
  UP: {
    key: 'up'
  },
  DOWN: {
    key: 'down'
  },
  UP_LEFT: {
    key: 'up-left'
  },
  UP_RIGHT: {
    key: 'up-right'
  },
  DOWN_RIGHT: {
    key: 'down-right'
  },
  DOWN_LEFT: {
    key: 'down-left'
  }
}

const match = (d1, d2) => {
  d1.opp = d2
  d2.opp = d1
}

match(DIRECTIONS.LEFT, DIRECTIONS.RIGHT)
match(DIRECTIONS.DOWN, DIRECTIONS.UP)
match(DIRECTIONS.UP_LEFT, DIRECTIONS.DOWN_RIGHT)
match(DIRECTIONS.UP_RIGHT, DIRECTIONS.DOWN_LEFT)