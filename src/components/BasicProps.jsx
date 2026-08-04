import { useState } from "react";

function Button({ text, color, size, onClick, disabled }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`
        rounded-lg
        font-medium
        transition-all
        duration-300

        ${
          size === "small"
            ? "px-4 py-1 text-sm"
            : size === "large"
              ? "px-8 py-3 text-lg"
              : "px-6 py-2"
        }

        ${
          color === "primary"
            ? "bg-blue-500 text-white hover:bg-blue-600"
            : color === "secondary"
              ? "bg-gray-500 text-white hover:bg-gray-600"
              : color === "danger"
                ? "bg-red-500 text-white hover:bg-red-600"
                : color === "success"
                  ? "bg-green-500 text-white hover:bg-green-600"
                  : "bg-blue-500 text-white"
        }

        ${
          disabled
            ? "cursor-not-allowed opacity-50"
            : "cursor-pointer hover:scale-105"
        }
      `}
    >
      {text}
    </button>
  );
}

function BasicProps() {
  const [clickCount, setClickCount] = useState(0);

  return (
    <section className="rounded-xl bg-white p-8 text-gray-900 shadow-2xl">
      <h2 className="text-2xl font-bold">
        Basic Props
      </h2>

      <p className="mt-2 text-gray-600">
        Props are used to send data from a parent component to a child
        component. Here, text, color, size and onClick are passed as props.
      </p>

      <div className="mt-6 space-y-4">
        <h3 className="text-lg font-semibold">
          Button clicked: {clickCount} times
        </h3>

        <div className="flex flex-wrap gap-3">
          <Button
            text="Primary Button"
            color="primary"
            size="medium"
            onClick={() =>
              setClickCount((previousCount) => previousCount + 1)
            }
          />

          <Button
            text="Success Button"
            color="success"
            size="small"
            onClick={() =>
              setClickCount((previousCount) => previousCount + 1)
            }
          />

          <Button
            text="Danger Button"
            color="danger"
            size="large"
            onClick={() =>
              setClickCount((previousCount) => previousCount + 1)
            }
          />

          <Button
            text="Disabled Button"
            color="secondary"
            disabled={true}
          />
        </div>
      </div>
    </section>
  );
}

export default BasicProps;