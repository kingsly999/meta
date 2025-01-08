const SessionForm: React.FC = () => {
    return (
      <div className="bg-black bg-opacity-30 text-white p-6 rounded-3xl shadow-lg max-w-sm w-full">
        <form className="space-y-4">
          <div>
            <h1 className="text-2xl p-4">Book Your One-One Session</h1>
          </div>
          {/* Complete Name Field */}
          <div className="relative">
            <input
              type="text"
              placeholder="Name"
              className="w-full px-4 py-2 bg-transparent border-b-2 border-gray-400 text-white focus:outline-none"
            />
          </div>
  
          {/* Email Address Field */}
          <div className="relative">
            <input
              type="email"
              placeholder="Email"
              className="w-full px-4 py-2 bg-transparent border-b-2 border-gray-400 text-white focus:outline-none"
            />
          </div>
  
          {/* Number Field */}
          <div className="flex relative">
            <input
              type="text"
              placeholder="Contact number"
              className="w-full px-4 py-2 bg-transparent border-b-2 border-gray-400 text-white focus:outline-none"
            />
          </div>
  
          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 rounded"
          >
            Submit
          </button>
        </form>
      </div>
    );
  };
  
  export default SessionForm;
  