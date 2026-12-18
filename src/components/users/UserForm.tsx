
import { useState, useEffect } from "react";

import type { User } from "@/types/type";

interface UserFormProps {
  onSubmit: (userData: {     //required(compulsory) prop
    name: string;
    email: string;
    phone: string;
  }) => void;

  initialData?: User | null;   //optional prop
  submitLabel?: string;       //optional prop
}

function UserForm({ onSubmit, initialData, submitLabel = "Save User" }: UserFormProps) {
  const [name, setName] = useState(initialData?.name ?? "");
  const [email, setEmail] = useState(initialData?.email ?? "");
  const [phone, setPhone] = useState(initialData?.phone ?? "");

//   const [error, setError] = useState("");

const [errors, setErrors] = useState({
    name: "",
    email: "",
    phone: "",
})




useEffect(() => {
    setName(initialData?.name ?? "");
    setEmail(initialData?.email ?? "");
    setPhone(initialData?.phone ?? "");


// setError("");

setErrors({
    name: "",
    email: "",
    phone: "",
})

}, [initialData]);



  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();


const newErrors = {
    name: "",
    email: "",
    phone: "",
};


if(!name.trim()){
    newErrors.name = "Name is required";
}


if(!email.trim()){
    newErrors.email = "Email is required";
} else {
    const emailPattern = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/i;

    if(!emailPattern.test(email.trim())){
        newErrors.email = "Please enter a valid email address";
    }
}


if(!phone.trim()){
    newErrors.phone = "Phone number is required";
} else {
    const phonePattern = /^\+[1-9]\d{1,14}$/;

    if(!phonePattern.test(phone.trim())){
        newErrors.phone = "Please enter a valid phone number";
    }
}


setErrors(newErrors);

if(newErrors.name || newErrors.email || newErrors.phone){
    return;
}





    // if (!name.trim() || !email.trim() || !phone.trim()) {
    //   setError("All fields are required.");
    //   return;
    // }

    // if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    //   setError("Please enter a valid email address.");
    //   return;
    // }

    // setError("");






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


{errors.name && (
    <p className="text-sm text-red-500">{errors.name}</p>
)}




        <div>
          <label>Email</label>
          <input
            type="email"
            placeholder="Enter email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}

                
            


            
          />
        </div>


{errors.email && (
    <p className="text-sm text-red-500">{errors.email}</p>
)}




        <div>
          <label>Phone</label>
          <input
            type="text"
            placeholder="Enter phone number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}

                
            

            
          />
        </div>

        {errors.phone && (
          <p className="text-sm text-red-500">{errors.phone}</p>
        )}

        <button type="submit">
         {submitLabel}
        </button>

      </div>
    </form>
  );
}

export default UserForm;
