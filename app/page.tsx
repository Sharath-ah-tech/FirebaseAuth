"use client";

import { signInWithPopup } from "firebase/auth";
import { ref, set } from "firebase/database";
import { useRouter } from "next/navigation";

import { auth, provider, db } from "./firebase";

export default function Home() {
  const router = useRouter();

  const handleGoogleSignIn = async () => {
    try {

      provider.setCustomParameters({
        prompt: "select_account",
      });
      
      const result = await signInWithPopup(auth, provider);

      const user = result.user;

      // Save user data in Firebase Realtime Database
      await set(ref(db, "users/" + user.uid), {
        name: user.displayName,
        email: user.email,
      });

      // Redirect to dashboard
      router.push("/dashboard");
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="text-center">
      <button onClick={handleGoogleSignIn} className='bg-white text-black px-4 py-3 rounded-lg mt-5 hover:bg-gray-200 transition duration-300'>
        Sign In with Google
      </button>
    </div>
  );
}