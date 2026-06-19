import { useState } from "react";
import axios from "axios";

export default function RegistrationForm() {

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: ""
  });

  const submitHandler = async (e) => {
    e.preventDefault();


await axios.post(
  "http://localhost:8000/api/enquiry",
  form
);

    alert("Registration Successful");
  };

  return (
    <section className="py-20 bg-gradient-to-r from-blue-50 to-purple-50">
      <div className="max-w-xl mx-auto">

        <h2 className="text-3xl font-bold mb-8 text-center">
          Register Now
        </h2>

       <form
          onSubmit={submitHandler}
          className="bg-white shadow-2xl rounded-3xl p-8 space-y-5"
       >

          <input
            type="text"
            placeholder="Name"
            className="w-full p-4 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
            onChange={(e)=>
              setForm({
                ...form,
                name:e.target.value
              })
            }
          />

          <input
            type="email"
            placeholder="Email"
            className="w-full p-4 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
            onChange={(e)=>
              setForm({
                ...form,
                email:e.target.value
              })
            }
          />

          <input
            type="text"
            placeholder="Phone Number"
            className="w-full p-4 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
            onChange={(e)=>
              setForm({
                ...form,
                phone:e.target.value
              })
            }
          />

         <button
            type="submit"
            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 rounded-xl font-bold hover:opacity-90"
         >
             Register Now
         </button>

        </form>
      </div>
    </section>
  );
}