import React, { useReducer } from "react";

// const initialState = {
//   counter: 0,
// };

const reducer = (state, action) => {
  switch (action.type) {
    case "increment":
      return { ...state, counter: state.counter + 1 };
    case "decrement":
      return { ...state, counter: state.counter - 1 };
    case "increment_by_value":
      return { ...state, counter: state.counter + action.value };
    case "decrement_by_value":
      return { ...state, counter: state.counter - action.value };

    default:
      return state;
  }
};

const Counter = () => {
  const [newState, dispatch] = useReducer(reducer, { counter: 0 });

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
            dispatch({
              type: "increment",
            });
          }}
        >
          Add
        </button>
        <button
          className="px-10 py-2 bg-cyan-500 hover:bg-cyan-600 rounded-lg text-lg font-medium mt-2"
          type="button"
          onClick={() => {
            dispatch({
              type: "decrement",
            });
          }}
        >
          Substract
        </button>
        <button
          className="px-10 py-2 bg-cyan-500 hover:bg-cyan-600 rounded-lg text-lg font-medium mt-2"
          type="button"
          onClick={() => {
            dispatch({
              type: "increment_by_value",
              value: 10,
            });
          }}
        >
          Add By Value
        </button>
        <button
          className="px-10 py-2 bg-cyan-500 hover:bg-cyan-600 rounded-lg text-lg font-medium mt-2"
          type="button"
          onClick={() => {
            dispatch({
              type: "decrement_by_value",
              value: 5,
            });
          }}
        >
          Substract By value
        </button>
      </div>
    </div>
  );
};

export default Counter;
