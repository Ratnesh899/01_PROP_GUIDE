function Card({ children, title, color = "blue" }) {
  const colorClasses = {
    blue: "border-blue-500 bg-blue-50",
    green: "border-green-500 bg-green-50",
    purple: "border-purple-500 bg-purple-50",
    red: "border-red-500 bg-red-50",
  };

  return (
    <div
      className={`
        rounded-lg
        border-l-4
        p-6
        shadow-md
        transition-all
        duration-300
        hover:-translate-y-1
        hover:shadow-xl
        ${colorClasses[color]}
      `}
    >
      {title && (
        <h3 className="mb-3 text-xl font-bold text-gray-900">
          {title}
        </h3>
      )}

      <div className="text-gray-700">
        {children}
      </div>
    </div>
  );
}

function Container({ children, layout = "vertical" }) {
  const layoutClasses = {
    vertical: "flex flex-col gap-4",
    horizontal: "flex flex-row flex-wrap gap-4",
    grid: "grid grid-cols-1 gap-5 md:grid-cols-2",
  };

  return (
    <div className={layoutClasses[layout]}>
      {children}
    </div>
  );
}

function ChildrenProps() {
  return (
    <section className="rounded-xl bg-white p-8 text-gray-900 shadow-2xl">
      <h2 className="text-2xl font-bold">
        Children Props
      </h2>

      <p className="mt-2 text-gray-600">
        Children props allow us to pass JSX content between the opening and
        closing tags of a component.
      </p>

      <h3 className="mb-4 mt-6 text-lg font-semibold">
        Card components with children
      </h3>

      <Container layout="grid">
        <Card title="User Profile" color="blue">
          <div className="space-y-2">
            <p>
              <strong>Name:</strong> John Doe
            </p>

            <p>
              <strong>Email:</strong> john@example.com
            </p>

            <p>
              <strong>Role:</strong> Frontend Developer
            </p>
          </div>
        </Card>

        <Card title="Course Details" color="green">
          <div className="space-y-2">
            <p>
              <strong>Course:</strong> React Basics
            </p>

            <p>
              <strong>Duration:</strong> 4 Weeks
            </p>

            <p>
              <strong>Level:</strong> Beginner
            </p>
          </div>
        </Card>

        <Card title="Important Note" color="purple">
          <p>
            Everything written inside the Card opening and closing tags is
            received through the children prop.
          </p>

          <button className="mt-4 cursor-pointer rounded-lg bg-purple-600 px-4 py-2 text-white transition hover:bg-purple-700">
            Learn More
          </button>
        </Card>

        <Card title="Warning" color="red">
          <p>
            The special prop name must be written exactly as children in
            lowercase.
          </p>
        </Card>
      </Container>
    </section>
  );
}

export default ChildrenProps;