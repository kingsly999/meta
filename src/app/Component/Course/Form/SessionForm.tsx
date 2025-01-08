const SessionForm: React.FC = () => {
  return (
    <div className="max-w-sm mx-auto m-4 relative overflow-hidden z-10 bg-[#171717] bg-opacity-100 p-8 rounded-lg shadow-md before:w-24 before:h-24 before:absolute before:bg-purple-600 before:bg-opacity-50 before:rounded-full before:-z-10 before:blur-2xl after:w-32 after:h-32 after:absolute after:bg-sky-400 after:bg-opacity-30 after:rounded-full after:-z-10 after:blur-xl after:top-24 after:-right-12">
      <h2 className="text-xl font-semibold text-center text-white mb-6">
        Book Your One-One Session
      </h2>

      <form method="post" action="#">
        <div className="mb-4">
          <label
            className="block text-sm font-medium text-gray-300"
            htmlFor="name"
          >
            Full Name
          </label>
          <input
            className="mt-1 p-1 w-full bg-black bg-opacity-50 border border-gray-600 rounded-md text-white"
            type="text"
          />
        </div>
        <div className="mb-4">
          <label
            className="block text-sm font-medium text-gray-300"
            htmlFor="email"
          >
            Email Address
          </label>
          <input
            className="mt-1 p-1 w-full bg-black bg-opacity-50 border border-gray-600 rounded-md text-white"
            name="email"
            id="email"
            type="email"
          />
        </div>
        <div className="mb-4">
          <label
            className="block text-sm font-medium text-gray-300"
            htmlFor="name"
          >
            Contact Number
          </label>
          <input
            className="mt-1 p-1 w-full bg-black bg-opacity-50 border border-gray-600 rounded-md text-white"
            type="text"
          />
        </div>
        <div className="mb-4">
          <label
            className="block text-sm font-medium text-gray-300"
            htmlFor="name"
          >
            Company Name
          </label>
          <input
            className="mt-1 p-1 w-full bg-black bg-opacity-50 border border-gray-600 rounded-md text-white"
            type="text"
          />
        </div>
        <div className="flex justify-center">
          <button
            className="bg-blue-500 text-white px-4 py-2 font-bold rounded-md "
            type="submit"
          >
            Submit
          </button>
        </div>
      </form>
    </div>
  );
};

export default SessionForm;
