const EventEmitter = require("events");
const eventEmitter = new EventEmitter();

eventEmitter.on("greet", (name) => {
  console.log(`hello, ${name}!`);
});

eventEmitter.on("farewell", (name) => {
  console.log(`goodbye, ${name}!`);
});

const userAction = (action, name) => {
  eventEmitter.emit(action, name);
};

const simulateUserActions = () => {
  userAction("greet", "alice");
  userAction("farewell", "bob");
};

module.exports = simulateUserActions;
