
import { useState, useEffect } from "react";

import type { User } from "@/types/type";

import { Input } from "../ui/input";

import { Button } from "../ui/button";

interface UserFormProps {
  onSubmit: (userData: {     //required(compulsory) prop
    name: string;
    email: string;
    phone: string;
  }) => Promise<void>;

  initialData?: User | null;   //optional prop
  submitLabel?: string;       //optional prop
  apiError?: string | null;   //optional prop
}

function UserForm({ onSubmit, initialData, submitLabel = "Save User", apiError, }: UserFormProps) {
  const [name, setName] = useState(initialData?.name ?? "");
  const [email, setEmail] = useState(initialData?.email ?? "");
  const [phone, setPhone] = useState(initialData?.phone ?? "");

//   const [error, setError] = useState("");

const [errors, setErrors] = useState({
    name: "",
    email: "",
    phone: "",
})

const [isSubmitting, setIsSubmitting] = useState(false);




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


//validation functions

function validateName (value:string){
    if(!value.trim()){
        return "Name is required";
    }
    return "";
}


function validateEmail (value: string){
    if(!value.trim()){
        return "Email is required";
    }

    const emailPattern = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/i;

    if(!emailPattern.test(value.trim())){
        return "Please enter a valid email address";
    }

    return "";
}


function validatePhone (value: string){
    if(!value.trim()){
        return "Phone number is required";
    }

    const phonePattern = /^\+[1-9]\d{1,14}$/;

    if(!phonePattern.test(value.trim())){
       return "Please enter a valid phone number";
    } 

    return "";
}












 async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if(isSubmitting){
        return;
    }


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






    // onSubmit({
    //   name: name.trim(),
    //   email: email.trim(),
    //   phone: phone.trim(),
    // });


setIsSubmitting(true);

try{
    await onSubmit({
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim(),
    });
} finally{
    setIsSubmitting(false);
}







  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="space-y-4">

        <div>
          <label>Name <span className="text-red-500">*</span></label>
          <Input
            type="text"
            placeholder="Enter name"
            value={name}
            onChange={(e) => {setName(e.target.value);

                setErrors((prev) => ({
                    ...prev,
                    name: validateName(e.target.value),
                }));
            }}

                
            className={errors.name ? "border-red-500 focus-visible:ring-red-500" : ""}

          
          />
        </div>


{errors.name && (
    <p className="text-sm text-red-500">{errors.name}</p>
)}




        <div>
          <label>Email <span className="text-red-500">*</span></label>
          <Input
            type="email"
            placeholder="Enter email"
            value={email}
            onChange={(e) => {setEmail(e.target.value);

                setErrors((prev) => ({
                    ...prev,
                    email: validateEmail(e.target.value),
                }));
            }}

                
            className={errors.email ? "border-red-500 focus-visible:ring-red-500" : ""}


            
          />
        </div>


{errors.email && (
    <p className="text-sm text-red-500 ">{errors.email}</p>
)}




        <div>
          <label>Phone <span className="text-red-500">*</span></label>
          <Input
            type="text"
            placeholder="Enter phone number"
            value={phone}
            onChange={(e) => {setPhone(e.target.value);

                setErrors((prev) => ({
                    ...prev,
                    phone: validatePhone(e.target.value),
                }));
            }}

                
            className={errors.phone ? "border-red-500 focus-visible:ring-red-500" : "" }
            

            
          />
        </div>

        {errors.phone && (
          <p className="text-sm text-red-500">{errors.phone}</p>
        )}


        {apiError && (
            <p className="text-sm text-red-500">
                {apiError}
            </p>
        )}

        <Button type="submit" disabled = {isSubmitting}
        className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
        >
        {isSubmitting ? "Saving..." : submitLabel}
        </Button>

      </div>
    </form>
  );
}

export default UserForm;
