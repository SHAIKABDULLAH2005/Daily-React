import React, { useState, useEffect } from "react";

const ConditionalGreeting = () => {
  const [greeting, setGreeting] = useState("");
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");

  // Determine greeting based on current time
  useEffect(() => {
    const hours = new Date().getHours();
    if (hours < 12) {
      setGreeting("Good Morning");
    } else if (hours < 18) {
      setGreeting("Good Afternoon");
    } else {
      setGreeting("Good Evening");
    }
  }, []);

  // Handle user input
  const handleSubmit = (e) => {
    e.preventDefault();
    let customGreeting = greeting;

    if (age && age < 18) {
      customGreeting = "Hey there, young friend!";
    } else if (gender.toLowerCase() === "male") {
      customGreeting += ", Mr. " + name;
    } else if (gender.toLowerCase() === "female") {
      customGreeting += ", Ms. " + name;
    } else if (name) {
      customGreeting += ", " + name;
    }

    setGreeting(customGreeting);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 text-center">
      <h1 className="text-3xl font-bold mb-4">{greeting || "Hello!"}</h1>

      <form onSubmit={handleSubmit} className="bg-white shadow-md rounded-lg p-6 w-80">
        <input
          type="text"
          placeholder="Enter your name"
          className="border p-2 w-full mb-2 rounded"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="number"
          placeholder="Enter your age"
          className="border p-2 w-full mb-2 rounded"
          value={age}
          onChange={(e) => setAge(e.target.value)}
        />
        <input
          type="text"
          placeholder="Enter your gender"
          className="border p-2 w-full mb-2 rounded"
          value={gender}
          onChange={(e) => setGender(e.target.value)}
        />
        <button
          type="submit"
          className="bg-blue-500 text-white font-semibold py-2 px-4 rounded hover:bg-blue-600"
        >
          Greet Me
        </button>
      </form>
    </div>
  );
};

export default ConditionalGreeting;