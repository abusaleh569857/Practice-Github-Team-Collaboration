import React, { useReducer } from "react";

const initialState = {
  counter: 0,
};

const reducer = (state, action) => {
  switch (action) {
    case "increment":
      return { ...state, counter: state.counter + 1 };
    case "decrement":
      return { ...state, counter: state.counter - 1 };

    default:
      return state;
  }
};

const Counter = () => {
  const [newState, dispatch] = useReducer(reducer, initialState);

  return (
    <div>
      <div className="w-[500px] bg-cyan-100 p-5 flex flex-col gap-2 border border-cyan-300 rounded-xl mx-auto my-5">
        <h1 className="text-center text-3xl font-bold mb-5">Counter App</h1>
        <h1 className="px-10 py-2 text-center bg-cyan-300 rounded-lg text-lg font-medium mt-2">
          Count : {newState.counter}
        </h1>
        <button
          className="px-10 py-2 bg-cyan-500 hover:bg-cyan-600 rounded-lg text-lg font-medium mt-2"
          type="button"
          onClick={() => {
            dispatch("increment");
          }}
        >
          Add
        </button>
        <button
          className="px-10 py-2 bg-cyan-500 hover:bg-cyan-600 rounded-lg text-lg font-medium mt-2"
          type="button"
          onClick={() => {
            dispatch("decrement");
          }}
        >
          Substract
        </button>
      </div>
    </div>
  );
};

export default Counter;
