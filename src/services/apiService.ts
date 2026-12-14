
import type { User } from "@/types/type";


const API_URL = "https://jsonplaceholder.typicode.com/users";

// GET request

export async function getUsers(): Promise<User[]> {

  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error("Failed to fetch users");
  }

  const data: User[] = await response.json();

  return data;
}

// POST request
export async function createUser(
    userData: Omit<User, "id" | "username">
  ): Promise<Omit<User, "username">> {
  
    const response = await fetch(API_URL, {
      method: "POST",
  
      headers: {
        "Content-Type": "application/json",
      },
  
      body: JSON.stringify(userData),
    });
  
    if (!response.ok) {
      throw new Error("Failed to create user");
    }
  
    const data: Omit<User, "username"> = await response.json();
  
    return data;
  }


  //PUT request

  export async function updateUser(userData: User): Promise<User> {
    
    const response = await fetch (`${API_URL }/${userData.id}`, {

    method: "PUT",

    headers:{ 
        "Content-Type": "application/json",
    },

    body: JSON.stringify(userData),

    });

    if(!response.ok){
     throw new Error("Failed to update user");
    }


    const data: User = await response.json();

    return data;

  }



  //delete request

  export async function deleteUser(userId: number): Promise<void> {
const response = await fetch(`${API_URL}/${userId}`, {

method: "DELETE",

});

if(!response.ok){
    throw new Error("Failed to delete user");
}

  }
