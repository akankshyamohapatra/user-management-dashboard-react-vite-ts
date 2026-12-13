
import { useState, useEffect } from "react";

import type { User } from "@/types/type";

interface UserFormProps {
  onSubmit: (userData: {     //required(compulsory) prop
    name: string;
    email: string;
    phone: string;
  }) => void;

  intialData?: User | null;   //optional prop
  submitLabel?: string;       //optional prop
}

function UserForm({ onSubmit, intialData, submitLabel = "Save User" }: UserFormProps) {
  const [name, setName] = useState(intialData?.name ?? "");
  const [email, setEmail] = useState(intialData?.email ?? "");
  const [phone, setPhone] = useState(intialData?.phone ?? "");

  const [error, setError] = useState("");

useEffect(() => {
    setName(intialData?.name ?? "");
    setEmail(intialData?.email ?? "");
    setPhone(intialData?.phone ?? "");
setError("");
}, [intialData]);



  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!name.trim() || !email.trim() || !phone.trim()) {
      setError("All fields are required.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    setError("");

    onSubmit({
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
    });
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="space-y-4">

        <div>
          <label>Name</label>
          <input
            type="text"
            placeholder="Enter name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div>
          <label>Email</label>
          <input
            type="email"
            placeholder="Enter email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div>
          <label>Phone</label>
          <input
            type="text"
            placeholder="Enter phone number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
        </div>

        {error && (
          <p className="text-sm text-red-500">{error}</p>
        )}

        <button type="submit">
         {submitLabel}
        </button>

      </div>
    </form>
  );
}

export default UserForm;
