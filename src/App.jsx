import { useCallback, useEffect, useRef, useState } from "react";

// Main App component for the password generator
function App() {
  // State variables to manage app behavior
  const [length, setLength] = useState(12);
  const [numAllowed, setNumAllowed] = useState(true);
  const [charAllowed, setCharAllowed] = useState(true);
  const [password, setPassword] = useState("");
  const [toast, setToast] = useState(false);

  // A ref to directly access the password input element
  const passwordRef = useRef(null);

  // Password generator function using useCallback for performance optimization.
  // This function is memoized and only re-created if its dependencies change.
  const passwordGenerator = useCallback(() => {
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    
    // Add numbers if numAllowed is true
    if (numAllowed) str += "0123456789";
    // Add a more comprehensive set of special characters
    if (charAllowed) str += "!@#$%^&*";

    // Loop to build the password of the specified length
    for (let i = 0; i < length; i++) {
      let charIndex = Math.floor(Math.random() * str.length);
      pass += str.charAt(charIndex);
    }
    setPassword(pass);
  }, [length, numAllowed, charAllowed]);

  // useEffect to trigger the password generator whenever options change.
  useEffect(() => {
    passwordGenerator();
  }, [length, numAllowed, charAllowed, passwordGenerator]);

  // Function to copy the password to the clipboard
  const copyPasswordToClipboard = useCallback(() => {
    // A try-catch block to handle potential clipboard API errors
    try {
      // Use the modern Clipboard API
      window.navigator.clipboard.writeText(password);
      // Select the text in the input field for visual feedback
      passwordRef.current?.select();
      // Use the actual password length for precise selection
      passwordRef.current?.setSelectionRange(0, password.length);
      // Show the toast notification
      setToast(true);
      // Hide the toast after 1.5 seconds
      setTimeout(() => setToast(false), 1500);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  }, [password]);

  return (
    <div className="relative w-full min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 flex items-center justify-center px-4 font-[Inter]">
      <div className="w-full max-w-md p-8 rounded-2xl bg-gray-800/40 backdrop-blur-xl border border-blue-500/20 shadow-[0_0_25px_rgba(59,130,246,0.2)]">
        <h1 className="text-4xl font-extrabold text-center mb-8 bg-gradient-to-r from-blue-400 via-fuchsia-400 to-purple-400 bg-clip-text text-transparent tracking-wide drop-shadow-lg">
          Cyber Password Generator
        </h1>

        {/* Password display and copy button */}
        <div className="flex items-center rounded-lg overflow-hidden bg-gray-700/60 border border-blue-500/20 shadow-inner mb-6 focus-within:ring-2 focus-within:ring-pink-500 transition-all">
          <input
            className="w-full px-4 py-3 text-white bg-transparent outline-none placeholder-gray-400 tracking-widest font-mono"
            type="text"
            value={password}
            placeholder="Generated password"
            readOnly
            ref={passwordRef}
          />
          <button
            onClick={copyPasswordToClipboard}
            className="bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 px-5 py-3 font-bold text-white text-sm rounded-r-lg transition-all active:scale-95 shadow-lg flex-shrink-0"
          >
            Copy
          </button>
        </div>

        {/* Options and controls */}
        <div className="flex flex-col gap-y-5 text-sm">
          {/* Password length control */}
          <div className="flex items-center justify-between">
            <label htmlFor="lengthRange" className="text-gray-200 font-medium">Length: {length}</label>
            <input
              type="range"
              min={4}
              max={50}
              value={length}
              onChange={(e) => setLength(Number(e.target.value))}
              className="w-40 accent-pink-500 cursor-pointer"
              id="lengthRange"
            />
          </div>

          {/* Include numbers checkbox */}
          <div className="flex items-center gap-x-3">
            <input
              type="checkbox"
              checked={numAllowed}
              id="number_input"
              onChange={() => setNumAllowed((prev) => !prev)}
              className="accent-pink-500 cursor-pointer w-4 h-4"
            />
            <label htmlFor="number_input" className="text-gray-200 font-medium">
              Include Numbers
            </label>
          </div>

          {/* Include special characters checkbox */}
          <div className="flex items-center gap-x-3">
            <input
              type="checkbox"
              checked={charAllowed}
              id="char_input"
              onChange={() => setCharAllowed((prev) => !prev)}
              className="accent-pink-500 cursor-pointer w-4 h-4"
            />
            <label htmlFor="char_input" className="text-gray-200 font-medium">
              Include Special Characters
            </label>
          </div>

          {/* Regenerate Password button */}
          <button
            onClick={passwordGenerator}
            className="w-full mt-2 bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 py-3 rounded-lg font-bold text-white tracking-wider shadow-lg active:scale-95 transition-all"
          >
            Regenerate Password
          </button>
        </div>
      </div>

      {/* Toast notification */}
      {toast && (
        <div className="absolute bottom-6 bg-gradient-to-r from-green-400 to-emerald-500 text-white px-5 py-2 rounded-lg shadow-lg animate-fade-in-out font-semibold">
          ✅ Password Copied!
        </div>
      )}

      {/* Animation styles for the toast */}
      <style>{`
        @keyframes fadeInOut {
          0% { opacity: 0; transform: translateY(20px); }
          10% { opacity: 1; transform: translateY(0); }
          90% { opacity: 1; transform: translateY(0); }
          100% { opacity: 0; transform: translateY(20px); }
        }
        .animate-fade-in-out {
          animation: fadeInOut 1.5s ease-in-out forwards;
        }
      `}</style>
    </div>
  );
}

export default App;
