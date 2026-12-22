import { useDispatch } from "react-redux";
import {  useState } from "react";
import { registerUser } from "./redux/auth/authThunks";
import { useSelector } from "react-redux";
import { selectUser } from "./redux/auth/authSelectors";

const App = () => {
  const dispatch = useDispatch();
  const [, setFormData] = useState([]);

  const inputData = {
    name: "Shakeel",
    email: "shafscdzf@gmail.com",
    password: "123",
    confirmPassword: "123",
  };

  let users = useSelector(selectUser);
  const handleSubmit = async () => {
    setFormData((prev) => [...prev, inputData]);
    const result = await dispatch(registerUser(inputData));

    if (registerUser.fulfilled.match(result)) {
      console.log("Success", result.payload);
    } else {
      console.log("Failed", result.payload); // normalizeError wala object
    }
  };
  return (
    <>
      <div className="text-center bg-gray-700">
        <p className="text-black">Redux Data</p>
        <p>Name: {users?.name}</p>
        <p>Email: {users?.email}</p>
        {/* {users?.map((item, index) => (
          <div key={index}>
            <p>Name: {item.name}</p>
            <p>Email: {item.email}</p>
            <p>Role: {item.role}</p>
          </div>
        ))} */}
        <button onClick={handleSubmit}>Click here</button>
      </div>
    </>
  );
};

export default App;
