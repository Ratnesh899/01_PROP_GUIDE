import { forwardRef, useRef } from "react";

const CustomInput = forwardRef(function CustomInput(
  { label, placeholder, className = "" },
  ref
) {
  return (
    <div className="mb-4">
      <label className="mb-2 block font-medium text-gray-700">
        {label}
      </label>

      <input
        ref={ref}
        type="text"
        placeholder={placeholder}
        className={`
          w-full
          rounded-lg
          border
          border-gray-300
          px-4
          py-2
          outline-none
          focus:ring-2
          focus:ring-blue-500
          ${className}
        `}
      />
    </div>
  );
});

function RefProps() {
  const firstInputRef = useRef(null);
  const secondInputRef = useRef(null);

  function focusFirstInput() {
    firstInputRef.current.focus();
  }

  function focusSecondInput() {
    secondInputRef.current.focus();
  }

  return (
    <section className="rounded-xl bg-white p-8 text-gray-900 shadow-xl">
      <h2 className="text-2xl font-bold">
        useRef and forwardRef
      </h2>

      <p className="mt-2 text-gray-600">
        Click a button to focus its related input field.
      </p>

      <div className="mt-6">
        <CustomInput
          ref={firstInputRef}
          label="Full Name"
          placeholder="Enter your full name"
        />

        <CustomInput
          ref={secondInputRef}
          label="Email Address"
          placeholder="Enter your email"
        />

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={focusFirstInput}
            className="rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
          >
            Focus Name Input
          </button>

          <button
            type="button"
            onClick={focusSecondInput}
            className="rounded-lg bg-green-600 px-4 py-2 text-white hover:bg-green-700"
          >
            Focus Email Input
          </button>
        </div>
      </div>
    </section>
  );
}

export default RefProps;