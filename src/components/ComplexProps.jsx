function UserProfileCard({ user, theme, actions }) {
  const initials = user.name
    .split(" ")
    .map((word) => word[0])
    .join("")
    .toUpperCase();

  return (
    <article
      style={{
        backgroundColor: theme.backgroundColor,
        color: theme.textColor,
      }}
      className="w-full max-w-md overflow-hidden rounded-2xl border border-white/10 shadow-2xl"
    >
      <div className="p-6">
        {/* Profile information */}
        <div className="flex items-center gap-4">
          <div
            style={{ backgroundColor: theme.badgeBg }}
            className="flex h-16 w-16 items-center justify-center rounded-full text-xl font-bold text-white shadow-lg"
          >
            {initials}
          </div>

          <div>
            <h2 className="text-2xl font-bold">
              {user.name}
            </h2>

            <p className="mt-1 text-sm opacity-70">
              {user.email}
            </p>

            <p className="mt-1 text-sm font-medium">
              {user.role}
            </p>

            <span
              style={{ backgroundColor: theme.badgeBg }}
              className="mt-2 inline-block rounded-full px-3 py-1 text-xs font-semibold text-white"
            >
              {user.status}
            </span>
          </div>
        </div>

        {/* Statistics */}
        <div className="mt-6 grid grid-cols-3 gap-3 text-center">
          <div className="rounded-xl bg-white/10 p-3">
            <p className="text-xl font-bold">
              {user.stats.posts}
            </p>

            <p className="text-xs opacity-70">
              Posts
            </p>
          </div>

          <div className="rounded-xl bg-white/10 p-3">
            <p className="text-xl font-bold">
              {user.stats.followers}
            </p>

            <p className="text-xs opacity-70">
              Followers
            </p>
          </div>

          <div className="rounded-xl bg-white/10 p-3">
            <p className="text-xl font-bold">
              {user.stats.following}
            </p>

            <p className="text-xs opacity-70">
              Following
            </p>
          </div>
        </div>

        {/* Buttons */}
        <div className="mt-6 flex gap-3">
          <button
            onClick={actions.primary.onClick}
            style={{ backgroundColor: theme.badgeBg }}
            className="flex-1 cursor-pointer rounded-xl px-4 py-3 font-semibold text-white transition duration-300 hover:scale-105"
          >
            {actions.primary.label}
          </button>

          <button
            onClick={actions.secondary.onClick}
            className="flex-1 cursor-pointer rounded-xl border border-white/30 px-4 py-3 font-semibold transition duration-300 hover:bg-white/10"
          >
            {actions.secondary.label}
          </button>
        </div>
      </div>
    </article>
  );
}

function ComplexProps() {
  // First user
  const johnUser = {
    name: "John Doe",
    email: "john@example.com",
    role: "Frontend Developer",
    status: "Active",

    stats: {
      posts: 145,
      followers: 2834,
      following: 421,
    },
  };

  // Second user
  const alisonUser = {
    name: "Alison Smith",
    email: "alison@example.com",
    role: "React Developer",
    status: "Available",

    stats: {
      posts: 98,
      followers: 1850,
      following: 310,
    },
  };

  // John theme
  const johnTheme = {
    backgroundColor: "#1f2937",
    textColor: "#ffffff",
    badgeBg: "#22c55e",
  };

  // Alison theme
  const alisonTheme = {
    backgroundColor: "#312e81",
    textColor: "#ffffff",
    badgeBg: "#a855f7",
  };

  // John buttons
  const johnActions = {
    primary: {
      label: "Follow",

      onClick: () => {
        alert("You followed John Doe");
      },
    },

    secondary: {
      label: "Message",

      onClick: () => {
        alert("Message sent to John Doe");
      },
    },
  };

  // Alison buttons
  const alisonActions = {
    primary: {
      label: "Follow",

      onClick: () => {
        alert("You followed Alison Smith");
      },
    },

    secondary: {
      label: "Message",

      onClick: () => {
        alert("Message sent to Alison Smith");
      },
    },
  };

  return (
    <section className="rounded-2xl bg-gradient-to-br from-gray-100 to-blue-100 p-8 shadow-xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">
          Complex Props with Complex Data in React
        </h1>

        <p className="mt-2 max-w-2xl text-gray-600">
          Passing user objects, theme objects and action functions from a parent
          component to a reusable child component.
        </p>
      </div>

      {/* Both profile cards */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <UserProfileCard
          user={johnUser}
          theme={johnTheme}
          actions={johnActions}
        />

        <UserProfileCard
          user={alisonUser}
          theme={alisonTheme}
          actions={alisonActions}
        />
      </div>
    </section>
  );
}

export default ComplexProps;