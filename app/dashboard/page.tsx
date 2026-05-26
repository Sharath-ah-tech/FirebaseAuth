"use client";

import { useState } from "react";
import { auth, db } from "../firebase";

import { push, ref } from "firebase/database";
import { signOut } from "firebase/auth";

export default function Dashboard() {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [email, setEmail] = useState("");
  const [gender, setGender] = useState("");
  const [contact, setContact] = useState("");

  const handleSubmit = async (e: any) => {
    e.preventDefault();

    const user = auth.currentUser;

    if (!user) {
      alert("User not logged in");
      return;
    }

    try {
      await push(ref(db, "formData/" + user.uid), {
        name,
        age,
        email,
        gender,
        contact,
      });

      alert("Data Stored Successfully");

      setName("");
      setAge("");
      setEmail("");
      setGender("");
      setContact("");
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="pl-10 bg-white text-black font-bold py-10 text-center">
      <h1 className="font-bold text-center text-3xl">Form</h1><br />

      <form onSubmit={handleSubmit} className="bg-gray-200 p-10 rounded-lg inline-block">
        <p>Name</p>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)} className="bg-black text-white px-4 py-2 rounded-lg"
        />
        <br />

        <p className="pt-5">Age</p>
        <input
          type="number"
          value={age}
          onChange={(e) => setAge(e.target.value)} className="bg-black text-white px-4 py-2 rounded-lg"
        />
        <br />

        <p className="pt-5">Email</p>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)} className="bg-black text-white px-4 py-2 rounded-lg"
        />
        <br />

        <p className="pt-5">Gender</p>

        <input
          type="radio"
          name="gender"
          value="male"
          onChange={(e) => setGender(e.target.value)}
        />
        Male

        <input
          type="radio"
          name="gender"
          value="female"
          onChange={(e) => setGender(e.target.value)}
        />
        Female

        <br />
        <p className="pt-5">Contact</p>

        <input
          type="tel"
          value={contact}
          onChange={(e) => setContact(e.target.value)} className="bg-black text-white px-4 py-2 rounded-lg"
        />

        <br />
        <br />

        <button type="submit" className="bg-black text-white px-4 py-2 rounded-lg hover:bg-white hover:text-black hover:border hover:border-black">Submit</button>
      </form>
    </div>
  );
}